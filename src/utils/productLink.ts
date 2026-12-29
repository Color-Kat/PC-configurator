// Domain without a scheme: dns-shop.ru/product, //ozon.ru/t/x, пример.рф
const BARE_DOMAIN = /^(?:\/\/)?((?:[a-z0-9а-яё_-]+\.)+(?:xn--[a-z0-9-]+|[a-zа-яё]{2,})(?::\d+)?(?:[/?#]\S*)?)$/i;

const isParsable = (url: string): boolean => {
    try {
        return Boolean(new URL(url).hostname);
    } catch {
        return false;
    }
};

const stripTrailingPunctuation = (url: string): string => {
    const stripped = url.replace(/[.,;:!?'»]+$/, "");
    const hasUnbalancedBracket =
        stripped.charAt(stripped.length - 1) === ")" &&
        stripped.split(")").length > stripped.split("(").length;

    return hasUnbalancedBracket ? stripTrailingPunctuation(stripped.slice(0, -1)) : stripped;
};

// Returns an absolute http(s) link from user text, or null if there is none
export const extractLink = (text: string): string | null => {
    const trimmed = text.trim();

    // Goes first so that vk.com/away.php?to=https://... stays whole
    const bare = trimmed.match(BARE_DOMAIN);
    if (bare) {
        const url = `https://${bare[1]}`;
        return isParsable(url) ? url : null;
    }

    const absolute = trimmed.match(/https?:\/\/[^\s<>"]+/i);
    if (!absolute) return null;

    // Punctuation belongs to the surrounding text, not to a link pasted on its own
    const url = absolute[0] === trimmed ? trimmed : stripTrailingPunctuation(absolute[0]);
    return isParsable(url) ? url : null;
};

// "12 999 ₽" -> "12999", "1.299,50" -> "1299.50"; null if the price is ambiguous
export const parsePastedPrice = (text: string): string | null => {
    const numbers = text
        .replace(/\s/g, " ")
        .match(/\d{1,3}(?: \d{3})+(?!\d)(?:[.,]\d{1,2}(?!\d))?|\d[\d.,]*/g);
    if (!numbers || numbers.length !== 1) return null;

    const value = numbers[0].replace(/ /g, "").replace(/[.,]+$/, "");
    const decimals = value.match(/[.,](\d{1,2})$/);
    if (!decimals) return value.replace(/[.,]/g, "");

    return `${value.slice(0, -decimals[0].length).replace(/[.,]/g, "")}.${decimals[1]}`;
};
