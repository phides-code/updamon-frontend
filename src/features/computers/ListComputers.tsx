import ComputerListItem from './ComputerListItem';
import { useGetComputersQuery } from './computersApiSlice';

const ListComputers = () => {
    const { data, isError, isLoading } = useGetComputersQuery();

    if (isLoading) {
        return <div>Loading...</div>;
    }
    if (isError) {
        return <div>Error loading computers.</div>;
    }

    const computers = data?.data ?? [];
    if (computers.length === 0) {
        return <div>No computers found.</div>;
    }

    return (
        <div>
            <h1>Computers List</h1>
            <ul>
                {computers.map((computer) => (
                    <ComputerListItem key={computer.id} computer={computer} />
                ))}
            </ul>
        </div>
    );
};

export default ListComputers;
