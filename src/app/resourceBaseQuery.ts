import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { backendUrl } from './backendUrl';
import { prepareAdminKeyHeaders } from './prepareAdminKeyHeaders';

export const resourceBaseQuery = (resource: string) =>
    fetchBaseQuery({
        baseUrl: backendUrl(resource),
        prepareHeaders: prepareAdminKeyHeaders,
    });
