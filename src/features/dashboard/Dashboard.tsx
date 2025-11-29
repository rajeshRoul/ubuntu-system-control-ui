import React, { useEffect, useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { SystemControls } from './SystemControls';
import { KeyboardControls } from './KeyboardControls';
import { Terminal } from './Terminal';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { api } from '../../api/endpoints';

export const Dashboard: React.FC = () => {
    const [systemStatus, setSystemStatus] = useState<'online' | 'offline' | 'loading'>('loading');

    useEffect(() => {
        const checkStatus = async () => {
            try {
                await api.ping();
                setSystemStatus('online');
            } catch (error) {
                setSystemStatus('offline');
            }
        };

        checkStatus();
        const interval = setInterval(checkStatus, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <Layout>
            <div className="flex justify-end mb-2">
                <StatusBadge status={systemStatus} />
            </div>

            <div className="flex flex-col gap-6">
                <SystemControls />
                <KeyboardControls />
                <Terminal />
            </div>
        </Layout>
    );
};
