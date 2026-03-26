import React from 'react';
import { cn } from '../../utils';

const Badge = ({ children, variant = 'neutral', className }) => {
    const variants = {
        neutral: 'bg-gray-100 text-gray-700',
        primary: 'bg-primary-50 text-primary-700 border border-primary-100',
        success: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
        warning: 'bg-amber-50 text-amber-700 border border-amber-100',
        danger: 'bg-rose-50 text-rose-700 border border-rose-100',
        info: 'bg-sky-50 text-sky-700 border border-sky-100',
    };

    return (
        <span className={cn(
            "px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider",
            variants[variant],
            className
        )}>
            {children}
        </span>
    );
};

export default Badge;
