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
                <div>No computers found.</div>
            ) : (
                <div>
                    <h1>Computers</h1>
                    <ul className='computer-list'>
                        {computers.map((computer) => (
                            <ComputerListItem
                                key={computer.id}
                                computer={computer}
                            />
                        ))}
                    </ul>
                </div>
            )}
        </QueryState>
    );
};

export default ListComputers;
