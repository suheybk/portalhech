import React from 'react';
import { twMerge } from 'tailwind-merge';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    title?: string;
    action?: React.ReactNode;
    onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ children, className, title, action, onClick }) => {
    return (
        <div
            className={twMerge("bg-white/80 backdrop-blur-sm border border-gold/30 rounded-xl shadow-lg overflow-hidden", className)}
            onClick={onClick}
        >
            {(title || action) && (
                <div className="px-4 py-3 border-b border-gold/20 flex items-center justify-between bg-parchment/30">
                    {title && <h3 className="font-serif font-bold text-ink">{title}</h3>}
                    {action && <div>{action}</div>}
                </div>
            )}
            <div className="p-4">
                {children}
            </div>
        </div>
    );
};
