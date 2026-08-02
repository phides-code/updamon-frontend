import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useGetComputersQuery, usePostComputerMutation } from './computersApiSlice';

interface AddComputerProps {
    setShowSuccess: React.Dispatch<React.SetStateAction<boolean>>;
}

const AddComputer = ({ setShowSuccess }: AddComputerProps) => {
    const navigate = useNavigate();

    const [newComputer, setNewComputer] = useState({
        descriptor: '',
        rating: '',
    });

    const [postComputer, { isLoading: isPostLoading, isError }] =
        usePostComputerMutation();
    const { refetch, isFetching: isGetFetching } = useGetComputersQuery();

    const isLoading = isPostLoading || isGetFetching;
    const submitDisabled =
        isLoading || !newComputer.descriptor || newComputer.rating === '';
    const cancelDisabled = isLoading;

    const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setNewComputer({ ...newComputer, [e.target.name]: e.target.value });
    };

    const handleCancel = () => {
        void navigate('/');
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Adding new Computer:', newComputer);

        try {
            const postResult = await postComputer({
                descriptor: newComputer.descriptor,
                rating: Number(newComputer.rating),
            }).unwrap();

            if (postResult.errorMessage) {
                throw new Error(postResult.errorMessage);
            }

            await refetch();
            setShowSuccess(true);
            navigate('/');
        } catch (error) {
            console.error('Error adding computer:', error);
        }
    };

    return (
        <div>
            <h1>Add Computer</h1>
            <p>Computers are a great source of potassium!</p>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor='descriptor'>Descriptor:</label>
                    <input
                        type='text'
                        id='descriptor'
                        name='descriptor'
                        required
                        placeholder='Enter computer descriptor'
                        autoFocus
                        onChange={handleOnChange}
                        value={newComputer.descriptor}
                        disabled={isLoading}
                    />
                </div>
                <div>
                    <label htmlFor='rating'>Rating:</label>
                    <input
                        type='number'
                        id='rating'
                        name='rating'
                        required
                        placeholder='Enter rating'
                        onChange={handleOnChange}
                        value={newComputer.rating}
                        disabled={isLoading}
                    />
                </div>
                <button type='submit' disabled={submitDisabled}>
                    Add Computer
                </button>

                <button
                    type='button'
                    disabled={cancelDisabled}
                    onClick={handleCancel}
                >
                    Cancel
                </button>
                {isError && <p>Error adding computer. Please try again.</p>}
            </form>
        </div>
    );
};
export default AddComputer;
