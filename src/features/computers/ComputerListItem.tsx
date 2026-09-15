import { Link } from 'react-router';
import type { Computer } from '../../types';

const ComputerListItem = ({ computer }: { computer: Computer }) => {
    return (
        <li>
            <Link to={`/${computer.id}`}>
                <strong>{computer.hostname}</strong>
                <span>
                    {computer.ip} · {computer.os}
                </span>
            </Link>
        </li>
    );
};

export default ComputerListItem;
