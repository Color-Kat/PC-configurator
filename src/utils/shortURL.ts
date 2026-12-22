interface ShortenerProvider {
    name: string;
    maxLength?: number;
    shorten: (url: string, signal: AbortSignal) => Promise<string>;
}

// Map to store failed providers and the timestamp of their failure
const failedProvidersCache = new Map<string, number>();
// Time-To-Live for the failure cache (5 minutes)
const FAILURE_TTL_MS = 5 * 60 * 1000;
// Per-provider network timeout so a blocked/hanging endpoint fails over quickly
const REQUEST_TIMEOUT_MS = 5000;

const providers: ShortenerProvider[] = [
    {
        name: "da.gd",
        shorten: async (url, signal) => {
            const res = await fetch(`https://da.gd/s?url=${encodeURIComponent(url)}`, { signal });
            if (!res.ok) throw new Error(`da.gd HTTP ${res.status}`);
            return res.text();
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
        name: "clck.ru",
        maxLength: 2000,
        shorten: async (url, signal) => {
            const res = await fetch(`https://clck.ru/--?url=${encodeURIComponent(url)}`, { signal });
            if (!res.ok) throw new Error(`clck.ru HTTP ${res.status}`);
            return res.text();
        },
    },
];

const isValidHttpUrl = (value: string): boolean => {
    try {
        const parsed = new URL(value);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
        return false;
    }
};

export const shortURL = async (link: string): Promise<string | false> => {
    const now = Date.now();

    for (const provider of providers) {
        if (provider.maxLength && link.length > provider.maxLength) {
            continue;
        }

        const failedAt = failedProvidersCache.get(provider.name);
        if (failedAt && now - failedAt < FAILURE_TTL_MS) {
            console.warn(`Skipping '${provider.name}' (in failure cache).`);
            continue;
        }

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

        try {
            const rawResult = await provider.shorten(link, controller.signal);
            const shortUrl = rawResult.trim();

            if (isValidHttpUrl(shortUrl)) {
                failedProvidersCache.delete(provider.name);
                return shortUrl;
            }

            throw new Error(`Invalid URL returned: ${shortUrl.slice(0, 60)}`);
        } catch (error) {
            const msg = error instanceof Error ? error.message : "Unknown error";
            console.warn(`Shortener '${provider.name}' failed. Caching failure. Reason: ${msg}`);
            failedProvidersCache.set(provider.name, now);
        } finally {
            clearTimeout(timeoutId);
        }
    }

    console.error("All shortener providers exhausted. Returning false.");
    return false;
};
