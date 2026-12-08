import { Link } from 'react-router';
import { useAppDispatch } from '../app/hooks';
import { clearAdminKey } from '../features/auth/authSlice';

const AppHeader = () => {
    const dispatch = useAppDispatch();

    return (
        <header className='app-header'>
            <div className='bbs-brand'>UPDAMON // NODE 01</div>
            <nav>
                <Link to='/'>[C] Computers</Link>
                <button type='button' onClick={() => dispatch(clearAdminKey())}>
                    Logoff
                </button>
            </nav>
        </header>
    );
};

export default AppHeader;
