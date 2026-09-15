import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';

export const ADMIN_KEY_STORAGE_KEY = 'updamon-admin-key';

export const readStoredAdminKey = (): string | null => {
    try {
        return localStorage.getItem(ADMIN_KEY_STORAGE_KEY);
    } catch {
        return null;
    }
};

export interface AuthState {
    adminKey: string | null;
}

const initialState: AuthState = {
    adminKey: null,
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setAdminKey(state, action: PayloadAction<string>) {
            state.adminKey = action.payload;
            try {
                localStorage.setItem(ADMIN_KEY_STORAGE_KEY, action.payload);
            } catch {
                // ignore storage failures
            }
        },
        clearAdminKey(state) {
            state.adminKey = null;
            try {
                localStorage.removeItem(ADMIN_KEY_STORAGE_KEY);
            } catch {
                // ignore storage failures
            }
        },
    },
    selectors: {
        selectAdminKey: (state) => state.adminKey,
    },
});

export const { setAdminKey, clearAdminKey } = authSlice.actions;
export const { selectAdminKey } = authSlice.selectors;
