import { useState, type FormEvent, type ReactNode } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { selectAdminKey, setAdminKey } from './authSlice';

const BANNER = `
 ██╗   ██╗██████╗ ██████╗  █████╗ ███╗   ███╗ ██████╗ ███╗   ██╗
 ██║   ██║██╔══██╗██╔══██╗██╔══██╗████╗ ████║██╔═══██╗████╗  ██║
 ██║   ██║██████╔╝██║  ██║███████║██╔████╔██║██║   ██║██╔██╗ ██║
 ██║   ██║██╔═══╝ ██║  ██║██╔══██║██║╚██╔╝██║██║   ██║██║╚██╗██║
 ╚██████╔╝██║     ██████╔╝██║  ██║██║ ╚═╝ ██║╚██████╔╝██║ ╚████║
  ╚═════╝ ╚═╝     ╚═════╝ ╚═╝  ╚═╝╚═╝     ╚═╝ ╚═════╝ ╚═╝  ╚═══╝
`;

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
            <div className='bbs-panel'>
                <pre className='bbs-banner' aria-hidden='true'>
                    {BANNER}
                </pre>
                <h1>System Access</h1>
                <p className='bbs-status'>
                    Carrier detected // waiting for authorization…
                </p>
                <p className='bbs-rule'>
                    ::::::::::::::::::::::::::::::::::::::::::::::
                </p>
                <form onSubmit={handleSubmit}>
                    <label htmlFor='admin-key'>Access key</label>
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
                        Connect
                    </button>
                </form>
                <div className='prompt-line' aria-hidden='true'>
                    <span>&gt;</span>
                    <span className='caret' />
                </div>
            </div>
        </div>
    );
};

export default AdminKeyGate;
