import React, { useState } from 'react';
import { Moon, MonitorOff } from 'lucide-react';
import { api } from '../../api/endpoints';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import toast from 'react-hot-toast';

export const SystemControls: React.FC = () => {
    const [loading, setLoading] = useState<string | null>(null);

    const handleSleep = async () => {
        setLoading('sleep');
        try {
            await api.sleep();
            toast.success('System suspending...');
        } catch (error) {
            toast.error('Failed to suspend system');
            console.error(error);
        } finally {
            setLoading(null);
        }
    };

    const handleScreenOff = async () => {
        setLoading('screenoff');
        try {
            await api.screenOff();
            toast.success('Screen turned off');
        } catch (error) {
            toast.error('Failed to turn off screen');
            console.error(error);
        } finally {
            setLoading(null);
        }
    };

    return (
        <Card title="Power Controls" description="Manage system power state">
            <div className="grid grid-cols-2 gap-4">
                <Button
                    variant="secondary"
                    onClick={handleSleep}
                    isLoading={loading === 'sleep'}
                    leftIcon={<Moon className="w-5 h-5" />}
                    className="h-24 flex-col gap-2"
                >
                    Sleep
                </Button>
                <Button
                    variant="secondary"
                    onClick={handleScreenOff}
                    isLoading={loading === 'screenoff'}
                    leftIcon={<MonitorOff className="w-5 h-5" />}
                    className="h-24 flex-col gap-2"
                >
                    Screen Off
                </Button>
            </div>
        </Card>
    );
};
