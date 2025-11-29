import React, { useState } from 'react';
import { Play, Trash2 } from 'lucide-react';
import { api } from '../../api/endpoints';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import toast from 'react-hot-toast';

export const Terminal: React.FC = () => {
    const [command, setCommand] = useState('');
    const [output, setOutput] = useState<string>('');
    const [loading, setLoading] = useState(false);

    const handleExecute = async (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!command.trim()) return;

        setLoading(true);
        try {
            const response = await api.executeScript(command);
            const result = response.data;
            const outputText = `> ${command}\n${result.stdout || ''}${result.stderr ? `\nSTDERR:\n${result.stderr}` : ''}`;
            setOutput(prev => outputText + '\n' + prev);
            setCommand('');
        } catch (error) {
            toast.error('Execution failed');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card title="Terminal" description="Execute shell commands">
            <div className="space-y-4">
                <form onSubmit={handleExecute} className="flex gap-2">
                    <Input
                        value={command}
                        onChange={(e) => setCommand(e.target.value)}
                        placeholder="Enter command..."
                        disabled={loading}
                    />
                    <Button
                        type="submit"
                        variant="primary"
                        isLoading={loading}
                        disabled={!command.trim()}
                        className="w-12 px-0"
                    >
                        <Play className="w-5 h-5" />
                    </Button>
                </form>

                <div className="bg-black/80 rounded-xl p-4 font-mono text-xs text-green-400 overflow-y-auto h-48 border border-white/10 relative group">
                    <pre className="whitespace-pre-wrap break-words">{output || '// Ready to execute commands...'}</pre>
                    {output && (
                        <button
                            onClick={() => setOutput('')}
                            className="absolute top-2 right-2 p-1.5 bg-zinc-800 rounded-md text-zinc-400 opacity-0 group-hover:opacity-100 transition-opacity hover:text-white"
                        >
                            <Trash2 className="w-3 h-3" />
                        </button>
                    )}
                </div>
            </div>
        </Card>
    );
};
