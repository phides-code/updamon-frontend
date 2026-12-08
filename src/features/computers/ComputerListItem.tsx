import { Link } from 'react-router';
import type { Computer } from '../../types';

const ComputerListItem = ({
    computer,
    index,
}: {
    computer: Computer;
    index: number;
}) => (
    <li>
        <Link to={`/${computer.id}`}>
            <strong>
                <span className='menu-index'>
                    [{String(index).padStart(2, '0')}]
                </span>
                {computer.hostname}
            </strong>
            <span>
                {computer.ip} :: {computer.os}
            </span>
        </Link>
    </li>
);

export default ComputerListItem;
