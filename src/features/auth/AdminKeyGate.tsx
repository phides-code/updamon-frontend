import { useState, type FormEvent, type ReactNode } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { selectAdminKey, setAdminKey } from './authSlice';

const AdminKeyGate = ({ children }: { children: ReactNode }) => {
    const dispatch = useAppDispatch();
    const adminKey = useAppSelector(selectAdminKey);
    const [input, setInput] = useState('');

    if (adminKey) {
        return children;
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const trimmed = input.trim();
        if (!trimmed) {
            return;
        }
        dispatch(setAdminKey(trimmed));
        setInput('');
    };

    return (
        <div className='admin-key-gate'>
            <h1>Updamon</h1>
            <p>Enter the admin key to view computers and sitreps.</p>
            <form onSubmit={handleSubmit}>
                <label htmlFor='admin-key'>Admin key</label>
                <input
                    id='admin-key'
                    name='admin-key'
                    type='password'
                    autoComplete='off'
                    value={input}
                    onChange={(e) => {
                        setInput(e.target.value);
                    }}
                    required
                />
                <button type='submit' disabled={!input.trim()}>
                    Continue
                </button>
            </form>
        </div>
    );
};

export default AdminKeyGate;
