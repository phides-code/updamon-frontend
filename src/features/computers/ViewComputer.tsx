import { useParams } from 'react-router';
import BackLink from '../../components/BackLink';
import DetailList from '../../components/DetailList';
import QueryState from '../../components/QueryState';
import { formatTimestamp } from '../../utils/formatTimestamp';
import SitrepList from '../sitreps/SitrepList';
import { useGetComputerByIdQuery } from './computersApiSlice';

const ViewComputer = () => {
    const { computerId } = useParams<{ computerId: string }>();
    const { data, isError, isLoading, error } = useGetComputerByIdQuery(
        computerId as string,
        { skip: !computerId },
    );

    const computer = data?.data;

    return (
        <QueryState
            label='computer'
            isLoading={isLoading}
            isError={isError}
            error={error}
            apiError={data?.error}
            notFound={!computer}
        >
            {computer ? (
                <div>
                    <BackLink to='/'>Host directory</BackLink>
                    <h1>{computer.hostname}</h1>
                    <p className='section-label'>Node dossier</p>
                    <DetailList
                        rows={[
                            ['ID', computer.id],
                            ['IP', computer.ip],
                            ['OS', computer.os],
                            ['Kernel', computer.kernel],
                            ['Model', computer.model],
                            ['RAM', computer.ram],
                            ['CPU', computer.cpu],
                            ['Storage', computer.storage],
                            ['Created', formatTimestamp(computer.createdOn)],
                        ]}
                    />
                    <SitrepList
                        hostname={computer.hostname}
                        computerId={computer.id}
                    />
                </div>
            ) : null}
        </QueryState>
    );
};

export default ViewComputer;
