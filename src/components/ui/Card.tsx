import React from 'react';
import { cn } from './Button';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    title?: string;
    description?: string;
}

export const Card: React.FC<CardProps> = ({
    className,
    title,
    description,
    children,
    ...props
}) => {
    return (
        <div
            className={cn(
                'bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-xl',
                className
            )}
            {...props}
        >
            {(title || description) && (
                <div className="mb-4">
                    {title && <h3 className="text-xl font-semibold text-white mb-1">{title}</h3>}
                    {description && <p className="text-sm text-zinc-400">{description}</p>}
                </div>
            )}
            {children}
        </div>
    );
};
