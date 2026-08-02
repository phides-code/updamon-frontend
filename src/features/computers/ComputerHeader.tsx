import { Link } from 'react-router';

const ComputerHeader = () => {
    return (
        <div>
            <div>
                <Link to='/'>Computers</Link>
            </div>
            <div>
                <Link to='/add-computer'>Add Computer</Link>
            </div>
        </div>
    );
};
export default ComputerHeader;
