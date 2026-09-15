import { Fragment, type ReactNode } from 'react';

type DetailRow = readonly [label: string, value: ReactNode];

const DetailList = ({ rows }: { rows: readonly DetailRow[] }) => (
    <dl className='detail-list'>
        {rows.map(([label, value]) => (
            <Fragment key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
            </Fragment>
        ))}
    </dl>
);

export default DetailList;
