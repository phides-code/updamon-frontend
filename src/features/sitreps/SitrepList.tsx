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
            <h2>Situation Reports</h2>
            <p className='section-label'>Latest traffic first</p>
            <QueryState
                label='sitreps'
                isLoading={isLoading || isFetching}
                isError={isError}
                error={error}
                apiError={data?.error}
            >
                {sitreps.length === 0 ? (
                    <div className='status-line'>No sitreps on file.</div>
                ) : (
                    <ul className='sitrep-list'>
                        {sitreps.map((sitrep, index) => (
                            <SitrepListItem
                                key={sitrep.id}
                                sitrep={sitrep}
                                computerId={computerId}
                                index={index + 1}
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
    index,
}: {
    sitrep: Sitrep;
    computerId: string;
    index: number;
}) => {
    const summary = formatSitrepSummary(sitrep);

    return (
        <li>
            <Link to={`/sitreps/${sitrep.id}`} state={{ computerId }}>
                <strong>
                    <span className='menu-index'>
                        [{String(index).padStart(2, '0')}]
                    </span>
                    {formatTimestamp(sitrep.createdOn)}
                </strong>
            </Link>
            {summary ? <span>{summary}</span> : null}
        </li>
    );
};

const sortNewestFirst = (sitreps: Sitrep[]): Sitrep[] =>
    [...sitreps].sort((a, b) => b.createdOn - a.createdOn);

export default SitrepList;
