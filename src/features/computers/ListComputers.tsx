import QueryState from '../../components/QueryState';
import ComputerListItem from './ComputerListItem';
import { useGetComputersQuery } from './computersApiSlice';

const ListComputers = () => {
    const { data, isError, isLoading, error } = useGetComputersQuery();
    const computers = data?.data ?? [];

    return (
        <QueryState
            label='computers'
            isLoading={isLoading}
            isError={isError}
            error={error}
            apiError={data?.error}
        >
            {computers.length === 0 ? (
                <div className='status-line'>No nodes online.</div>
            ) : (
                <div>
                    <h1>Host Directory</h1>
                    <p className='section-label'>
                        Select a system // {computers.length} listed
                    </p>
                    <p className='bbs-rule'>
                        ----------------------------------------
                    </p>
                    <ul className='computer-list'>
                        {computers.map((computer, index) => (
                            <ComputerListItem
                                key={computer.id}
                                computer={computer}
                                index={index + 1}
                            />
                        ))}
                    </ul>
                </div>
            )}
        </QueryState>
    );
};

export default ListComputers;
