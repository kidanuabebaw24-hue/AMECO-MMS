import React from 'react';
import { cn } from '../../utils';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className,
    loading = false,
    icon: Icon,
    ...props
}) => {
    const variants = {
        primary: 'bg-primary-600 text-white hover:bg-primary-700 shadow-sm shadow-primary-200 shadow-primary-500/10',
        secondary: 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50',
        success: 'bg-emerald-500 text-white hover:bg-emerald-600',
        danger: 'bg-rose-500 text-white hover:bg-rose-600',
        ghost: 'bg-transparent text-gray-500 hover:bg-gray-100 hover:text-gray-900',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-xs font-semibold rounded-lg',
        md: 'px-4 py-2.5 text-sm font-bold rounded-xl',
        lg: 'px-6 py-3.5 text-base font-bold rounded-2xl',
    };

    return (
        <button
            disabled={loading || props.disabled}
            className={cn(
                'inline-flex items-center justify-center transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {loading && <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />}
            {!loading && Icon && <Icon size={size === 'sm' ? 14 : 18} className="mr-2" />}
            {children}
        </button>
    );
};

export default Button;
