import { partTypes, PCItemData } from "@pages/configurator/configuratorTypes";
import { defaultPCItemData, PCConfigI } from "@pages/configurator/PCConfig";

type PartType = keyof typeof partTypes;

interface CompactItem {
    t?: string;
    l?: string;
    p?: number;
    q?: number;
}

type CompactConfig = Partial<Record<PartType, CompactItem>>;

const bytesToBase64Url = (bytes: Uint8Array): string => {
    let binary = "";
    for (let i = 0; i < bytes.length; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};

const base64UrlToBytes = (str: string): Uint8Array => {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
};

const compressDeflateRaw = async (input: Uint8Array): Promise<Uint8Array | null> => {
    const CS = (globalThis as unknown as { CompressionStream?: new (format: string) => TransformStream<Uint8Array, Uint8Array> }).CompressionStream;
    if (!CS) return null;

    const stream = new CS("deflate-raw");
    const writer = stream.writable.getWriter();
    writer.write(input);
    writer.close();

    const buffer = await new Response(stream.readable).arrayBuffer();
    return new Uint8Array(buffer);
};

const decompressDeflateRaw = async (input: Uint8Array): Promise<Uint8Array | null> => {
    const DS = (globalThis as unknown as { DecompressionStream?: new (format: string) => TransformStream<Uint8Array, Uint8Array> }).DecompressionStream;
    if (!DS) return null;

    const stream = new DS("deflate-raw");
    const writer = stream.writable.getWriter();
    writer.write(input);
    writer.close();

    const buffer = await new Response(stream.readable).arrayBuffer();
    return new Uint8Array(buffer);
};

const isPartType = (key: string): key is PartType =>
    Object.prototype.hasOwnProperty.call(partTypes, key);

export const encodeConfigToURL = async (data: PCConfigI, baseHref?: string): Promise<string> => {
    const base = new URL(baseHref ?? `${window.location.origin}${window.location.pathname}`);
    base.search = "";

    const compact: CompactConfig = {};
    (Object.keys(partTypes) as PartType[]).forEach((type) => {
        const item = data[type];
        if (!item) return;

        const title = item.title || "";
        const link = (item.link || "").trim();
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 1;

        if (!title && !link && price <= 0 && quantity === 1) return;

        const entry: CompactItem = {};
        if (title) entry.t = title;
        if (link) entry.l = link;
        if (price > 0) entry.p = price;
        if (quantity !== 1) entry.q = quantity;
        compact[type] = entry;
    });

    if (Object.keys(compact).length === 0) {
        return base.href;
    }

    try {
        const rawBytes = new TextEncoder().encode(JSON.stringify(compact));
        const compressed = await compressDeflateRaw(rawBytes);
        if (compressed) {
            base.searchParams.set("d", bytesToBase64Url(compressed));
            return base.href;
        }
    } catch (error) {
        console.warn("Failed to compress config URL, falling back to plain query params:", error);
    }

    // Fallback for browsers without CompressionStream
    (Object.keys(compact) as PartType[]).forEach((type) => {
        const entry = compact[type];
        if (!entry) return;
        if (entry.t) base.searchParams.set(`${type}@title`, entry.t);
        if (entry.l) base.searchParams.set(`${type}@link`, entry.l);
        if (entry.p) base.searchParams.set(`${type}@price`, String(entry.p));
        if (entry.q && entry.q !== 1) base.searchParams.set(`${type}@quantity`, String(entry.q));
    });

    return base.href;
};

export const decodeConfigFromURL = async (search: string): Promise<Partial<PCConfigI>> => {
    const params = new URLSearchParams(search);
    const result: Partial<PCConfigI> = {};

    const compressedParam = params.get("d");
    if (compressedParam) {
        try {
            const bytes = base64UrlToBytes(compressedParam);
            const decompressed = await decompressDeflateRaw(bytes);
            if (decompressed) {
                const parsed = JSON.parse(new TextDecoder().decode(decompressed)) as CompactConfig;
                if (parsed && typeof parsed === "object") {
                    Object.keys(parsed).forEach((key) => {
                        if (!isPartType(key)) return;
                        const entry = parsed[key];
                        if (!entry || typeof entry !== "object") return;
                        result[key] = {
                            ...defaultPCItemData,
                            title: typeof entry.t === "string" ? entry.t : "",
                            link: typeof entry.l === "string" ? entry.l : "",
                            price: Number(entry.p) || 0,
                            quantity: Number(entry.q) || 1,
                        };
                    });
                    return result;
                }
            }
        } catch (error) {
            console.error("Failed to decode compressed config from URL:", error);
        }
    }

    // Legacy query format: ?GPU@title=...&GPU@link=...
    params.forEach((value, rawKey) => {
        const sepIdx = rawKey.indexOf("@");
        if (sepIdx === -1) return;

        const type = rawKey.slice(0, sepIdx);
        const field = rawKey.slice(sepIdx + 1) as keyof PCItemData;
        if (!isPartType(type)) return;
        if (!Object.prototype.hasOwnProperty.call(defaultPCItemData, field)) return;

        if (!result[type]) {
            result[type] = { ...defaultPCItemData };
        }

        const target = result[type]!;
        if (field === "price") {
            target.price = Number(value) || 0;
        } else if (field === "quantity") {
            target.quantity = Number(value) || 1;
        } else {
            target[field] = value;
        }
    });

    return result;
};
