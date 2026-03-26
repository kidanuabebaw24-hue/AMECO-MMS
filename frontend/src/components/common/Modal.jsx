import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils';

const Modal = ({ isOpen, onClose, title, children, maxWidth = 'max-w-md' }) => {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEsc);
        }
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-x-hidden overflow-y-auto">
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm animate-in fade-in duration-300"
                onClick={onClose}
            ></div>

            {/* Modal */}
            <div className={cn(
                "relative w-full bg-white rounded-[2.5rem] shadow-2xl shadow-gray-900/20 border border-gray-100 flex flex-col animate-in zoom-in-95 duration-300",
                maxWidth
            )}>
                {/* Header */}
                <div className="px-8 pt-8 pb-4 flex items-center justify-between">
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">
                        {title}
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-2xl transition-all duration-200"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="px-8 pb-8">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Modal;
