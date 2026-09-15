import { combineSlices, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import {
    authSlice,
    readStoredAdminKey,
} from '../features/auth/authSlice';
import { computersApiSlice } from '../features/computers/computersApiSlice';
import { sitrepsApiSlice } from '../features/sitreps/sitrepsApiSlice';

const rootReducer = combineSlices(
    authSlice,
    computersApiSlice,
    sitrepsApiSlice,
);

export type RootState = ReturnType<typeof rootReducer>;

export const makeStore = (preloadedState?: Partial<RootState>) => {
    const store = configureStore({
        reducer: rootReducer,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware()
                .concat(computersApiSlice.middleware)
                .concat(sitrepsApiSlice.middleware),
        preloadedState: {
            ...preloadedState,
            auth: {
                adminKey: readStoredAdminKey(),
                ...preloadedState?.auth,
            },
        },
    });
    setupListeners(store.dispatch);
    return store;
};

export const store = makeStore();

export type AppStore = typeof store;
export type AppDispatch = AppStore['dispatch'];
