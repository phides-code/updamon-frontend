import { useLocation, useParams } from 'react-router';
import BackLink from '../../components/BackLink';
import DetailList from '../../components/DetailList';
import QueryState from '../../components/QueryState';
import { formatTimestamp } from '../../utils/formatTimestamp';
import { useGetSitrepByIdQuery } from './sitrepsApiSlice';

type SitrepLocationState = {
    computerId?: string;
};

const ViewSitrep = () => {
    const { sitrepId } = useParams<{ sitrepId: string }>();
    const { state } = useLocation() as { state: SitrepLocationState | null };
    const computerId = state?.computerId;

    const { data, isError, isLoading, error } = useGetSitrepByIdQuery(
        sitrepId as string,
        { skip: !sitrepId },
    );

    const sitrep = data?.data;

    return (
        <QueryState
            label='sitrep'
            isLoading={isLoading}
            isError={isError}
            error={error}
            apiError={data?.error}
            notFound={!sitrep}
        >
            {sitrep ? (
                <div>
                    {computerId ? (
                        <BackLink to={`/${computerId}`}>
                            {sitrep.hostname}
                        </BackLink>
                    ) : (
                        <BackLink to='/'>Host directory</BackLink>
                    )}
                    <h1>Sitrep // {sitrep.hostname}</h1>
                    <p className='section-label'>
                        {formatTimestamp(sitrep.createdOn)}
                    </p>
                    <DetailList
                        rows={[
                            ['ID', sitrep.id],
                            ['Hostname', sitrep.hostname],
                            ['WAP', sitrep.wap],
                            ['Free', <pre>{sitrep.free}</pre>],
                            ['Who', <pre>{sitrep.who}</pre>],
                            ['Last', <pre>{sitrep.last}</pre>],
                            ['DF', <pre>{sitrep.df}</pre>],
                            ['Apt log', <pre>{sitrep.aptlog}</pre>],
                            ['Tailscale', <pre>{sitrep.tailscale}</pre>],
                            ['Bluetooth', <pre>{sitrep.bluetooth}</pre>],
                        ]}
                    />
                </div>
            ) : null}
        </QueryState>
    );
};

export default ViewSitrep;
