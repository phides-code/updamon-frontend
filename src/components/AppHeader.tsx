import { Link } from 'react-router';
import { useAppDispatch } from '../app/hooks';
import { clearAdminKey } from '../features/auth/authSlice';

const AppHeader = () => {
    const dispatch = useAppDispatch();

    return (
        <header className='app-header'>
            <nav>
                <Link to='/'>Computers</Link>
            </nav>
            <button type='button' onClick={() => dispatch(clearAdminKey())}>
                Clear admin key
            </button>
        </header>
    );
};

export default AppHeader;
