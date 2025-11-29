import React from 'react';
import { cn } from './Button';

interface StatusBadgeProps {
    status: 'online' | 'offline' | 'loading' | 'unknown';
    className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, className }) => {
    const styles = {
        online: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        offline: 'bg-red-500/10 text-red-400 border-red-500/20',
        loading: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
        unknown: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
    };

    const labels = {
        online: 'System Online',
        offline: 'System Offline',
        loading: 'Checking Status...',
        unknown: 'Status Unknown',
    };

    return (
        <div
            className={cn(
                'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border',
                styles[status],
                className
            )}
        >
            <span className={cn("w-1.5 h-1.5 rounded-full mr-2",
                status === 'online' ? 'bg-emerald-400 animate-pulse' :
                    status === 'offline' ? 'bg-red-400' :
                        status === 'loading' ? 'bg-yellow-400 animate-pulse' :
                            'bg-zinc-400'
            )} />
            {labels[status]}
        </div>
    );
};
