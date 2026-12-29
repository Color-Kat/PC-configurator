interface ShortenerProvider {
    // Hostname of the service, short links must belong to it
    name: string;
    maxLength?: number;
    shorten: (url: string, signal: AbortSignal) => Promise<string>;
}

// Map to store failed providers and the timestamp of their failure
const failedProvidersCache = new Map<string, number>();
// Time-To-Live for the failure cache (5 minutes)
const FAILURE_TTL_MS = 5 * 60 * 1000;
// A silent provider is not dropped, the next one just starts alongside it
const NEXT_PROVIDER_DELAY_MS = 2000;
// Limit for the whole call
const TOTAL_TIMEOUT_MS = 10000;

// Links must not expire and should redirect at once. da.gd is last: it shows a warning page for fresh links
const providers: ShortenerProvider[] = [
    {
        name: "clck.ru",
        maxLength: 2000,
        shorten: async (url, signal) => {
            const res = await fetch(`https://clck.ru/--?url=${encodeURIComponent(url)}`, { signal });
            if (!res.ok) throw new Error(`clck.ru HTTP ${res.status}`);
            return res.text();
        },
    },
    {
        name: "is.gd",
        shorten: async (url, signal) => {
            const res = await fetch(`https://is.gd/create.php?format=json&url=${encodeURIComponent(url)}`, { signal });
            if (!res.ok) throw new Error(`is.gd HTTP ${res.status}`);
            const data = (await res.json()) as { shorturl?: string };
            if (!data.shorturl) throw new Error("is.gd missing shorturl");
            return data.shorturl;
        },
    },
    {
        name: "shrtr.top",
        shorten: async (url, signal) => {
            const res = await fetch("https://shrtr.top/api/v1/shorten", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url }),
                signal,
            });
            if (!res.ok) throw new Error(`shrtr.top HTTP ${res.status}`);
            const data = (await res.json()) as { short_url?: string };
            if (!data.short_url) throw new Error("shrtr.top missing short_url");
            return data.short_url;
        },
    },
    {
        name: "da.gd",
        shorten: async (url, signal) => {
            const res = await fetch(`https://da.gd/s?url=${encodeURIComponent(url)}`, { signal });
            if (!res.ok) throw new Error(`da.gd HTTP ${res.status}`);
            return res.text();
        },
    },
];

const isShortLinkOf = (provider: ShortenerProvider, value: string): boolean => {
    try {
        const parsed = new URL(value);
        return /^https?:$/.test(parsed.protocol) && parsed.hostname === provider.name;
    } catch {
        return false;
    }
};

const failedRecently = (provider: ShortenerProvider): boolean =>
    Date.now() - (failedProvidersCache.get(provider.name) ?? 0) < FAILURE_TTL_MS;

const tryProvider = async (provider: ShortenerProvider, link: string, signal: AbortSignal): Promise<string | false> => {
    try {
        const shortUrl = (await provider.shorten(link, signal)).trim();
        if (!isShortLinkOf(provider, shortUrl)) {
            throw new Error(`Invalid URL returned: ${shortUrl.slice(0, 60)}`);
        }

        failedProvidersCache.delete(provider.name);
        return shortUrl;
    } catch (error) {
        const msg = error instanceof Error ? error.message : "Unknown error";
        console.warn(`Shortener '${provider.name}' failed. Caching failure. Reason: ${msg}`);
        failedProvidersCache.set(provider.name, Date.now());
        return false;
    }
};

export const shortURL = (link: string): Promise<string | false> => {
    const suitable = providers.filter(({ maxLength }) => !maxLength || link.length <= maxLength);

    // Recently failed providers go last but are still tried: the ad blocker may be off by now
    const queue = [
        ...suitable.filter((provider) => !failedRecently(provider)),
        ...suitable.filter(failedRecently),
    ];

    return new Promise((resolve) => {
        const controller = new AbortController();
        let nextTimer: ReturnType<typeof setTimeout>;
        let active = 0;
        let isFinished = false;

        const finish = (result: string | false) => {
            if (isFinished) return;
            isFinished = true;
            clearTimeout(nextTimer);
            clearTimeout(totalTimer);
            controller.abort();
            resolve(result);
        };

        const startNext = () => {
            if (isFinished) return;
            clearTimeout(nextTimer);

            const provider = queue.shift();
            if (!provider) {
                if (active === 0) finish(false);
                return;
            }

            active++;
            nextTimer = setTimeout(startNext, NEXT_PROVIDER_DELAY_MS);
            tryProvider(provider, link, controller.signal).then((result) => {
                active--;
                if (result) finish(result);
                else startNext();
            });
        };

        const totalTimer = setTimeout(() => finish(false), TOTAL_TIMEOUT_MS);
        startNext();
    });
};
