import React from 'react';
import { cn } from '../../utils';

const Input = ({ label, icon: Icon, error, className, ...props }) => {
    return (
        <div className="space-y-1.5">
            {label && (
                <label className="text-sm font-black text-gray-700 ml-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                {Icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-primary-500">
                        <Icon size={18} />
                    </div>
                )}
                <input
                    className={cn(
                        "w-full bg-white border border-gray-200 text-gray-900 text-sm rounded-2xl focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 block p-3.5 transition-all duration-200 outline-none",
                        Icon ? "pl-11" : "pl-4",
                        error ? "border-red-500 focus:ring-red-500/20 focus:border-red-500" : "hover:border-gray-300",
                        className
                    )}
                    {...props}
                />
            </div>
            {error && (
                <p className="text-xs font-bold text-red-500 ml-1 mt-1 animate-in slide-in-from-top-1 duration-200">
                    {error}
                </p>
            )}
        </div>
    );
};

export default Input;
