import clsx from 'clsx';
import './ui.css';

export function Card({ children, className }) {
    return <div className={clsx('ui-card', className)}>{children}</div>;
}

export function CardHeader({ children, className }) {
    return <div className={clsx('ui-card-header', className)}>{children}</div>;
}

export function CardContent({ children, className }) {
    return <div className={clsx('ui-card-content', className)}>{children}</div>;
}
