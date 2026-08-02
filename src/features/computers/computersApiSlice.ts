import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Computer } from '../../types';

interface ComputersApiResponse {
    data: Computer[] | null;
    errorMessage: string | null;
}

interface ComputerApiResponse {
    data: Computer | null;
    errorMessage: string | null;
}

const PATH = 'computers';

export const computersApiSlice = createApi({
    baseQuery: fetchBaseQuery({
        baseUrl: import.meta.env.VITE_COMPUTERS_SERVICE_URL as string,
    }),
    reducerPath: `${PATH}Api`,
    endpoints: (build) => ({
        getComputers: build.query<ComputersApiResponse, void>({
            query: () => ({
                url: '',
                method: 'GET',
            }),
        }),
        getComputerById: build.query<ComputerApiResponse, string>({
            query: (id) => ({
                url: `/${id}`,
                method: 'GET',
            }),
        }),
        postComputer: build.mutation<ComputerApiResponse, Partial<Computer>>({
            query: (newComputer) => ({
                url: '',
                method: 'POST',
                body: newComputer,
            }),
        }),
        deleteComputer: build.mutation<ComputerApiResponse, string>({
            query: (id) => ({
                url: `/${id}`,
                method: 'DELETE',
            }),
        }),
        putComputer: build.mutation<ComputerApiResponse, Partial<Computer>>({
            query: (updatedComputer) => ({
                url: `/${updatedComputer.id}`,
                method: 'PUT',
                body: updatedComputer,
            }),
        }),
    }),
});

export const {
    useGetComputersQuery,
    useGetComputerByIdQuery,
    usePostComputerMutation,
    useDeleteComputerMutation,
    usePutComputerMutation,
} = computersApiSlice;
