import { createApi } from '@reduxjs/toolkit/query/react';
import { resourceBaseQuery } from '../../app/resourceBaseQuery';
import type { ApiResponse, Computer } from '../../types';

export const computersApiSlice = createApi({
    baseQuery: resourceBaseQuery('computers'),
    reducerPath: 'computersApi',
    endpoints: (build) => ({
        getComputers: build.query<ApiResponse<Computer[]>, void>({
            query: () => ({ url: '', method: 'GET' }),
        }),
        getComputerById: build.query<ApiResponse<Computer>, string>({
            query: (id) => ({ url: `/${id}`, method: 'GET' }),
        }),
    }),
});

export const { useGetComputersQuery, useGetComputerByIdQuery } =
    computersApiSlice;
