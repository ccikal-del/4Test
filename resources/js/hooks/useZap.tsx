import {
    addTaskAPI,
    scanOWASPAPI,
    scanOWASPShort as scanOWASPShortAPI,
} from '@/service/zapService';
import { useCallback, useState } from 'react';

export interface ZapResponse<T = unknown> {
    success: boolean;
    data?: T;
    message?: string;
    zap_error?: unknown;
}

function useZap() {
    const [scan, setScan] = useState<ZapResponse | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const execute = useCallback(
        async <T,>(
            request: () => Promise<{ data: ZapResponse<T> }>,
        ): Promise<ZapResponse<T> | null> => {
            setLoading(true);
            setError(null);

            try {
                const response = await request();
                setScan(response.data as ZapResponse);

                return response.data;
            } catch (err) {
                console.error(err);
                setError(
                    err instanceof Error ? err.message : 'ZAP request failed',
                );

                return null;
            } finally {
                setLoading(false);
            }
        },
        [],
    );

    const addTask = useCallback(
        (url: string) => execute<{ scan: string }>(() => addTaskAPI(url)),
        [execute],
    );

    const scanOWASP = useCallback(
        (url: string) => execute<unknown>(() => scanOWASPAPI(url)),
        [execute],
    );

    const scanOWASPShort = useCallback(
        (url: string) => execute<unknown>(() => scanOWASPShortAPI(url)),
        [execute],
    );

    return {
        scan,
        loading,
        error,
        addTask,
        scanOWASP,
        scanOWASPShort,
    };
}

export default useZap;
