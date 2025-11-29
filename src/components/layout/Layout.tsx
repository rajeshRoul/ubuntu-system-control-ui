import React from 'react';
import { Terminal } from 'lucide-react';

interface LayoutProps {
    children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-blue-500/30">
            <div className="max-w-md mx-auto min-h-screen flex flex-col bg-black shadow-2xl shadow-black border-x border-zinc-800/50">
                <header className="px-6 py-5 border-b border-zinc-800/50 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                                <Terminal className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-white leading-tight">Ubuntu Control</h1>
                                <p className="text-xs text-zinc-400">Remote System Management</p>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-6 flex flex-col gap-6">
                    {children}
                </main>

                <footer className="p-6 text-center text-xs text-zinc-600 border-t border-zinc-800/50">
                    <p>© 2025 System Control UI</p>
                </footer>
            </div>
        </div>
    );
};
