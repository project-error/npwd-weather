import { useState, useEffect } from 'react';
import { createFetchNui, isBrowserMode } from '@npwd/sdk';
import { mockHandlers } from '../mock';
import type { WeatherData } from '../../../shared/types';

type ApiResponse<T> = { ok: true; data: T } | { ok: false; error: string };

const fetchNui = createFetchNui('npwd-weather');

async function weatherApi<T>(event: string, data?: unknown): Promise<T> {
  if (isBrowserMode) {
    const handler = mockHandlers[event];
    if (!handler) throw new Error(`No mock for ${event}`);
    const result = handler(data) as ApiResponse<T>;
    if (!result.ok) throw new Error(result.error || 'Request failed');
    return result.data;
  }
  const result = await fetchNui<ApiResponse<T>>(event, data);
  if (!result.ok) throw new Error(result.error || 'Request failed');
  return result.data;
}

export function useWeatherData(intervalMs = 30000) {
  const [data, setData] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const poll = () => {
      weatherApi<WeatherData>('weather:getData')
        .then((d) => {
          if (mounted) {
            setData(d);
            setError(null);
          }
        })
        .catch((e) => {
          if (mounted) setError(e.message);
        });
    };

    poll();
    const id = setInterval(poll, intervalMs);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, [intervalMs]);

  return { data, error };
}
