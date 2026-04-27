import type { WeatherType, WeatherData } from '../shared/types';

const WEATHER_HASHES: Record<number, WeatherType> = {
  0x36a83d84: 'CLEAR',
  0x97aa0a79: 'EXTRASUNNY',
  0x30fdaf5c: 'CLOUDS',
  0xbb898d2d: 'OVERCAST',
  0x54a69840: 'RAIN',
  0x6db1a50d: 'CLEARING',
  0xb677829f: 'THUNDER',
  0xab757100: 'SMOG',
  0xd61bde01: 'FOGGY',
  0xaac9c895: 'XMAS',
  0x23fb812b: 'SNOWLIGHT',
  0x27ea2814: 'BLIZZARD',
  0xefb6eff6: 'SNOW',
  0xa4ca1326: 'NEUTRAL',
};

const WEATHER_TEMPS: Record<WeatherType, { min: number; max: number }> = {
  EXTRASUNNY: { min: 32, max: 38 },
  CLEAR: { min: 24, max: 30 },
  CLOUDS: { min: 18, max: 24 },
  OVERCAST: { min: 14, max: 20 },
  RAIN: { min: 12, max: 18 },
  CLEARING: { min: 16, max: 22 },
  THUNDER: { min: 10, max: 16 },
  SMOG: { min: 22, max: 28 },
  FOGGY: { min: 8, max: 14 },
  XMAS: { min: -5, max: 2 },
  SNOWLIGHT: { min: -2, max: 4 },
  BLIZZARD: { min: -10, max: -3 },
  SNOW: { min: -6, max: 0 },
  NEUTRAL: { min: 18, max: 24 },
};

function weatherFromHash(hash: number): WeatherType {
  return WEATHER_HASHES[hash >>> 0] ?? 'CLEAR';
}

function simulateTemperature(weather: WeatherType, hour: number): number {
  const { min, max } = WEATHER_TEMPS[weather];
  const timeRad = ((hour - 2) / 24) * 2 * Math.PI;
  const timeFactor = (Math.sin(timeRad - Math.PI / 2) + 1) / 2;
  return min + (max - min) * timeFactor;
}

function windChillAdjust(temp: number, windSpeed: number): number {
  return temp - windSpeed / 5;
}

RegisterNuiCallback('weather:getData', (_data: unknown, cb: (data: any) => void) => {
  const prevHash = GetPrevWeatherTypeHashName();
  const nextHash = GetNextWeatherTypeHashName();
  const [, , progress] = GetWeatherTypeTransition();
  const hours = GetClockHours();
  const minutes = GetClockMinutes();
  const windSpeed = GetWindSpeed();
  const windDirection = GetWindDirection();
  const rainLevel = GetRainLevel();

  const currentWeather = weatherFromHash(progress < 0.5 ? prevHash : nextHash);
  const nextWeather = weatherFromHash(nextHash);

  const temperature = simulateTemperature(currentWeather, hours);
  const feelsLike = windChillAdjust(temperature, windSpeed);

  const data: WeatherData = {
    currentWeather,
    nextWeather,
    transitionProgress: progress,
    hours,
    minutes,
    windSpeed: Math.round(windSpeed * 10) / 10,
    windDirection: Math.round(windDirection),
    rainLevel,
    temperature: Math.round(temperature),
    feelsLike: Math.round(feelsLike),
  };

  cb({ ok: true, data });
});
