import type { Sitrep } from '../../types';
import { formatTimestamp } from '../../utils/formatTimestamp';
import { formatSitrepSummary } from '../../utils/sitrepSummary';
import QueryState from '../../components/QueryState';
import { Link } from 'react-router';
import { useGetSitrepsForHostQuery } from './sitrepsApiSlice';

type SitrepListProps = {
    hostname: string;
    computerId: string;
};

const SitrepList = ({ hostname, computerId }: SitrepListProps) => {
    const { data, isError, isLoading, isFetching, error } =
        useGetSitrepsForHostQuery(hostname);

    const sitreps = sortNewestFirst(data?.data ?? []);

    return (
        <section>
            <h2>Sitreps</h2>
            <QueryState
                label='sitreps'
                isLoading={isLoading || isFetching}
                isError={isError}
                error={error}
                apiError={data?.error}
            >
                {sitreps.length === 0 ? (
                    <div>No sitreps for this host.</div>
                ) : (
                    <ul className='sitrep-list'>
                        {sitreps.map((sitrep) => (
                            <SitrepListItem
                                key={sitrep.id}
                                sitrep={sitrep}
                                computerId={computerId}
                            />
                        ))}
                    </ul>
                )}
            </QueryState>
        </section>
    );
};

const SitrepListItem = ({
    sitrep,
    computerId,
}: {
    sitrep: Sitrep;
    computerId: string;
}) => {
    const summary = formatSitrepSummary(sitrep);

    return (
        <li>
            <Link
                to={`/sitreps/${sitrep.id}`}
                state={{ computerId }}
            >
                {formatTimestamp(sitrep.createdOn)}
            </Link>
            {summary ? <span>{summary}</span> : null}
        </li>
    );
};

const sortNewestFirst = (sitreps: Sitrep[]): Sitrep[] =>
    [...sitreps].sort((a, b) => b.createdOn - a.createdOn);

export default SitrepList;
