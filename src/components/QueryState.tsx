import type { ReactNode } from 'react';
import { httpStatusSuffix } from '../utils/httpStatusSuffix';

type QueryStateProps = {
    label: string;
    isLoading: boolean;
    isError: boolean;
    error?: unknown;
    apiError?: string | null;
    notFound?: boolean;
    children: ReactNode;
};

/** Renders loading / error / not-found, otherwise children. */
const QueryState = ({
    label,
    isLoading,
    isError,
    error,
    apiError,
    notFound = false,
    children,
}: QueryStateProps) => {
    if (isLoading) {
        return <div>Loading {label}…</div>;
    }
    if (isError) {
        return (
            <div>
                Error loading {label}
                {httpStatusSuffix(error)}.
            </div>
        );
    }
    if (apiError) {
        return <div>Error: {apiError}</div>;
    }
    if (notFound) {
        return <div>{capitalize(label)} not found.</div>;
    }
    return children;
};

const capitalize = (value: string): string =>
    value.length === 0 ? value : value[0].toUpperCase() + value.slice(1);

export default QueryState;
