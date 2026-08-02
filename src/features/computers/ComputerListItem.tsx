import { Link } from 'react-router';
import { useDeleteComputerMutation, useGetComputersQuery } from './computersApiSlice';
import { useState } from 'react';
import type { Computer } from '../../types';

const ComputerListItem = ({ computer }: { computer: Computer }) => {
    const [deleteComputer, { isLoading, isError }] = useDeleteComputerMutation();
    const { refetch, isFetching } = useGetComputersQuery();

    const [deletingThis, setDeletingThis] = useState(false);

    const handleDelete = async () => {
        console.log(`Deleting computer with id: ${computer.id}`);

        try {
            setDeletingThis(true);
            const deleteResult = await deleteComputer(computer.id).unwrap();

            if (deleteResult.errorMessage) {
                throw new Error(deleteResult.errorMessage);
            }

            await refetch();
        } catch (error) {
            console.error('Error deleting computer:', error);
        }
    };

    const disableDeleteButton = (isFetching || isLoading) && deletingThis;

    return (
        <li>
            <Link to={`/${computer.id}`}>
                {computer.descriptor} ({computer.rating})
            </Link>
            <button disabled={disableDeleteButton} onClick={handleDelete}>
                Delete
            </button>
            {isError && <span>Error deleting computer.</span>}
        </li>
    );
};

export default ComputerListItem;
