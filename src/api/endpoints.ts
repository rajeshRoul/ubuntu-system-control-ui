import { apiClient } from './client';

export interface ApiResponse<T = any> {
    status: 'success' | 'error';
    message?: string;
    content?: T;
    // For exec endpoint
    return_code?: number;
    stdout?: string;
    stderr?: string;
    // For keyboard endpoints
    output?: string;
    disabled_ids?: string[];
    final_output?: string;
}

export const api = {
    ping: () => apiClient.get<ApiResponse>('/ping'),
    sleep: () => apiClient.post<ApiResponse>('/sleep'),
    screenOff: () => apiClient.post<ApiResponse>('/screenoff'),
    executeScript: (script: string) => apiClient.post<ApiResponse>('/exec', { script }),
    getKeyboardStatus: () => apiClient.get<ApiResponse>('/keyboardstatus'),
    disableInternalKeyboard: () => apiClient.get<ApiResponse>('/keyboarddisableinternal'),
};
