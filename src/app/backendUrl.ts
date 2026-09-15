/** Base API URL from env with a resource path segment appended. */
export const backendUrl = (resource: string): string => {
    const base = String(import.meta.env.VITE_BACKEND_URL ?? '').replace(
        /\/+$/,
        '',
    );
    const path = resource.replace(/^\/+/, '');
    return `${base}/${path}`;
};
