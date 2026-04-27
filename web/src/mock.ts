import type { WeatherData } from '../../shared/types';

const MOCK_WEATHER: WeatherData = {
  currentWeather: 'CLEAR',
  nextWeather: 'CLOUDS',
  transitionProgress: 0.3,
  hours: 14,
  minutes: 30,
  windSpeed: 12.5,
  windDirection: 225,
  rainLevel: 0.0,
  temperature: 28,
  feelsLike: 26,
};

export const mockHandlers: Record<string, (data?: unknown) => unknown> = {
  'weather:getData': () => ({ ok: true, data: MOCK_WEATHER }),
};
