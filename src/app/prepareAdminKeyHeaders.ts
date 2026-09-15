import type { BaseQueryApi } from '@reduxjs/toolkit/query';
import type { RootState } from './store';

export const prepareAdminKeyHeaders = (
    headers: Headers,
    { getState }: Pick<BaseQueryApi, 'getState'>,
): Headers => {
    const key = (getState() as RootState).auth.adminKey;
    if (key) {
        headers.set('x-admin-key', key);
    }
    return headers;
};
