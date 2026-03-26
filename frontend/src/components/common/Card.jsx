import React from 'react';
import { cn } from '../../utils';

const Card = ({ children, className }) => {
    return (
        <div className={cn("bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden", className)}>
            {children}
        </div>
    );
};

const CardHeader = ({ children, className }) => (
    <div className={cn("px-6 py-4 border-b border-gray-50 bg-gray-50/30", className)}>
        {children}
    </div>
);

const CardContent = ({ children, className }) => (
    <div className={cn("p-6", className)}>
        {children}
    </div>
);

export { Card, CardHeader, CardContent };
