import type { ReactNode } from 'react';
import { Link } from 'react-router';

const BackLink = ({ to, children }: { to: string; children: ReactNode }) => (
    <p className='nav-back'>
        <Link to={to}>{children}</Link>
    </p>
);

export default BackLink;
