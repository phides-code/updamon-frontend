import { useParams } from 'react-router';
import {
    useGetComputerByIdQuery,
    useGetComputersQuery,
    usePutComputerMutation,
} from './computersApiSlice';
import { useState } from 'react';

const ViewComputer = () => {
    const { computerId } = useParams<{ computerId: string }>();

    const [editMode, setEditMode] = useState(false);
    const [updatedDescriptor, setUpdatedDescriptor] = useState('');
    const [updatedRating, setUpdatedRating] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);

    const {
        data,
        isError: isQueryError,
        isLoading: isQueryLoading,
        isFetching: isQueryFetching,
        refetch: refetchQuery,
    } = useGetComputerByIdQuery(computerId as string);
    const [putComputer, { isLoading: isPutLoading, isError: isPutError }] =
        usePutComputerMutation();
    const { isFetching: isGetFetching, refetch: refetchGet } =
        useGetComputersQuery();

    const handleEdit = () => {
        if (data?.data) {
            setUpdatedDescriptor(data.data.descriptor);
            setUpdatedRating(String(data.data.rating));
        }
        setEditMode(true);
    };

    const handleCancel = () => {
        setEditMode(false);
    };

    const refetchQueryAndGet = async () => {
        await refetchQuery();
        await refetchGet();
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Updating Computer:', updatedDescriptor, updatedRating);

        try {
            const putResult = await putComputer({
                id: computerId as string,
                descriptor: updatedDescriptor,
                rating: Number(updatedRating),
            }).unwrap();

            if (putResult.errorMessage) {
                throw new Error(putResult.errorMessage);
            }

            await refetchQueryAndGet();
            setShowSuccess(true);
            setEditMode(false);
        } catch (error) {
            console.error('Error adding computer:', error);
        }
    };

    if (isQueryLoading) {
        return <div>Loading...</div>;
    }
    if (isQueryError) {
        return <div>Error loading computer.</div>;
    }
    const computer = data?.data;
    if (!computer) {
        return <div>Computer not found.</div>;
    }

    const unchanged =
        computer.descriptor === updatedDescriptor &&
        computer.rating === Number(updatedRating);
    const isLoading = isPutLoading || isQueryFetching || isGetFetching;
    const submitDisabled =
        isLoading || unchanged || !updatedDescriptor || updatedRating === '';
    const cancelDisabled = isLoading;

    return (
        <div>
            <h1>Computer Details</h1>
            <p>ID: {computer.id}</p>
            <p>Created At: {new Date(computer.createdOn).toLocaleString()}</p>

            {editMode ? (
                <div>
                    <form onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor='descriptor'>Descriptor:</label>
                            <input
                                type='text'
                                id='descriptor'
                                name='descriptor'
                                value={updatedDescriptor}
                                required
                                onChange={(e) => {
                                    setUpdatedDescriptor(e.target.value);
                                }}
                                disabled={isLoading}
                            />
                        </div>
                        <div>
                            <label htmlFor='rating'>Rating:</label>
                            <input
                                type='number'
                                id='rating'
                                name='rating'
                                value={updatedRating}
                                required
                                onChange={(e) => {
                                    setUpdatedRating(e.target.value);
                                }}
                                disabled={isLoading}
                            />
                        </div>
                        <button type='submit' disabled={submitDisabled}>
                            Update Computer
                        </button>
                        <button
                            type='button'
                            disabled={cancelDisabled}
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>
                        {isPutError && (
                            <p>Error updating computer. Please try again.</p>
                        )}
                    </form>
                </div>
            ) : (
                <div>
                    <p>Descriptor: {computer.descriptor}</p>
                    <p>Rating: {computer.rating}</p>
                    <button onClick={handleEdit}>Edit</button>
                </div>
            )}
            {showSuccess && (
                <div>
                    <h2>Computer updated successfully!</h2>
                    <button
                        onClick={() => {
                            setShowSuccess(false);
                        }}
                    >
                        Close
                    </button>
                </div>
            )}
        </div>
    );
};

export default ViewComputer;
