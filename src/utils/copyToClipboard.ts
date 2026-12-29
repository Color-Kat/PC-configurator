const copyWithTextarea = (text: string): boolean => {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.top = '0';
    el.style.left = '-9999px';

    document.body.appendChild(el);
    try {
        el.select();
        el.setSelectionRange(0, text.length);
        return document.execCommand('copy');
    } catch {
        return false;
    } finally {
        document.body.removeChild(el);
    }
};

// Accepts a promise so the copy can start inside the click: Safari rejects it after an await
export const copyToClipboard = async (text: string | Promise<string>): Promise<boolean> => {
    if (typeof text !== 'string' && typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
        try {
            const blob = text.then((value) => new Blob([value], { type: 'text/plain' }));
            await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
            return true;
        } catch (error) {
            console.warn('Async clipboard write failed, trying plain text:', error);
        }
    }

    const value = await text;

    if (navigator.clipboard?.writeText) {
        try {
            await navigator.clipboard.writeText(value);
            return true;
        } catch (error) {
            console.warn('Clipboard API failed, trying execCommand:', error);
        }
    }

    return copyWithTextarea(value);
};
