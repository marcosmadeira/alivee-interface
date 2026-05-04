import clsx from 'clsx';

export function ProgressBar({ value, max = 100, variant = 'primary', className }) {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={clsx('w-full bg-gray-200 rounded-full h-2.5', className)}>
            <div
                className={clsx('h-2.5 rounded-full transition-all duration-300', {
                    'bg-indigo-600': variant === 'primary',
                    'bg-green-500': variant === 'success',
                    'bg-red-500': variant === 'error',
                })}
                style={{
                    width: `${percentage}%`,
                    backgroundColor: variant === 'primary' ? 'var(--color-primary)' :
                        variant === 'success' ? 'var(--color-success)' :
                            variant === 'error' ? 'var(--color-error)' : 'var(--color-primary)'
                }}
            ></div>
        </div>
    );
}
