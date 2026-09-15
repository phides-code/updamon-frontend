/** Append HTTP status when RTK Query exposes one on the error object. */
export const httpStatusSuffix = (error: unknown): string => {
    if (error && typeof error === 'object' && 'status' in error) {
        return ` (${String((error as { status: unknown }).status)})`;
    }
    return '';
};
