import { createApi } from '@reduxjs/toolkit/query/react';
import { resourceBaseQuery } from '../../app/resourceBaseQuery';
import type { ApiResponse, Sitrep } from '../../types';

export const sitrepsApiSlice = createApi({
    baseQuery: resourceBaseQuery('sitreps'),
    reducerPath: 'sitrepsApi',
    endpoints: (build) => ({
        getSitrepById: build.query<ApiResponse<Sitrep>, string>({
            query: (id) => ({ url: `/${id}`, method: 'GET' }),
        }),
        getSitrepsForHost: build.query<ApiResponse<Sitrep[]>, string>({
            query: (hostname) => ({
                url: `/forhost/${encodeURIComponent(hostname)}`,
                method: 'GET',
            }),
        }),
    }),
});

export const { useGetSitrepByIdQuery, useGetSitrepsForHostQuery } =
    sitrepsApiSlice;
