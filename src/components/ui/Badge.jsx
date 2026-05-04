import clsx from 'clsx';
import './ui.css';

export function Badge({ children, variant = 'neutral', className }) {
    return (
        <span className={clsx('ui-badge', `status-${variant}`, className)}>
            {children}
        </span>
    );
}
