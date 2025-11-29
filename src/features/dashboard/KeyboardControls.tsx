import React, { useState, useEffect } from 'react';
import { RefreshCw, PowerOff } from 'lucide-react';
import { api } from '../../api/endpoints';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import toast from 'react-hot-toast';

export const KeyboardControls: React.FC = () => {
    const [status, setStatus] = useState<string>('');
    const [loading, setLoading] = useState(false);
    const [disabling, setDisabling] = useState(false);

    const fetchStatus = async () => {
        setLoading(true);
        try {
            const response = await api.getKeyboardStatus();
            setStatus(response.data.output || 'No output');
        } catch (error) {
            toast.error('Failed to fetch keyboard status');
            setStatus('Error fetching status');
        } finally {
            setLoading(false);
        }
    };

    const handleDisable = async () => {
        setDisabling(true);
        try {
            const response = await api.disableInternalKeyboard();
            setStatus(response.data.final_output || 'Disabled');
            toast.success('Internal keyboard disabled');
        } catch (error) {
            toast.error('Failed to disable keyboard');
        } finally {
            setDisabling(false);
        }
    };

    useEffect(() => {
        fetchStatus();
    }, []);

    return (
        <Card title="Keyboard Manager" description="Control internal Asus keyboard">
            <div className="space-y-4">
                <div className="bg-black/40 rounded-lg p-3 font-mono text-xs text-zinc-400 overflow-x-auto border border-white/5 min-h-[60px]">
                    {loading ? 'Loading status...' : status}
                </div>

                <div className="flex gap-3">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={fetchStatus}
                        isLoading={loading}
                        leftIcon={<RefreshCw className="w-4 h-4" />}
                        className="flex-1"
                    >
                        Refresh
                    </Button>
                    <Button
                        variant="danger"
                        size="sm"
                        onClick={handleDisable}
                        isLoading={disabling}
                        leftIcon={<PowerOff className="w-4 h-4" />}
                        className="flex-1"
                    >
                        Disable Internal
                    </Button>
                </div>
            </div>
        </Card>
    );
};
