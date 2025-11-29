import React from 'react';
import { cn } from './Button';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

export const Input: React.FC<InputProps> = ({ className, ...props }) => {
    return (
        <input
            className={cn(
                'w-full bg-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all',
                className
            )}
            {...props}
        />
    );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { }

export const TextArea: React.FC<TextAreaProps> = ({ className, ...props }) => {
    return (
        <textarea
            className={cn(
                'w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all resize-none font-mono text-sm',
                className
            )}
            {...props}
        />
    );
};
