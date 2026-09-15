export const formatTimestamp = (epochMs: number): string =>
    new Date(epochMs).toLocaleString();
