import clsx from 'clsx';
import './ui.css';

export function Button({
    children,
    variant = 'primary',
    size = 'md',
    className,
    isLoading,
    disabled,
    ...props
}) {
    return (
        <button
            className={clsx(
                'ui-button',
                `variant-${variant}`,
                `size-${size}`,
                isLoading && 'loading',
                className
            )}
            disabled={disabled || isLoading}
            {...props}
        >
            {isLoading ? <span className="spinner" /> : children}
        </button>
    );
}
