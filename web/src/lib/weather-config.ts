import type { ComponentType } from 'react';
import {
  Sun,
  CloudSun,
  Cloud,
  CloudRain,
  CloudLightning,
  CloudFog,
  CloudSnow,
  Snowflake,
  Haze,
} from 'lucide-react';
import type { WeatherType } from '../../../shared/types';

export interface WeatherStyle {
  icon: ComponentType<{ className?: string }>;
  label: string;
  gradient: string;
}

export const WEATHER_CONFIG: Record<WeatherType, WeatherStyle> = {
  EXTRASUNNY: {
    icon: Sun,
    label: 'Extra Sunny',
    gradient: 'linear-gradient(135deg, #f59e0b, #ea580c)',
  },
  CLEAR: {
    icon: Sun,
    label: 'Clear',
    gradient: 'linear-gradient(135deg, #38bdf8, #3b82f6)',
  },
  CLOUDS: {
    icon: CloudSun,
    label: 'Partly Cloudy',
    gradient: 'linear-gradient(135deg, #7dd3fc, #94a3b8)',
  },
  OVERCAST: {
    icon: Cloud,
    label: 'Overcast',
    gradient: 'linear-gradient(135deg, #94a3b8, #6b7280)',
  },
  RAIN: {
    icon: CloudRain,
    label: 'Rain',
    gradient: 'linear-gradient(135deg, #64748b, #1d4ed8)',
  },
  CLEARING: {
    icon: CloudSun,
    label: 'Clearing',
    gradient: 'linear-gradient(135deg, #7dd3fc, #60a5fa)',
  },
  THUNDER: {
    icon: CloudLightning,
    label: 'Thunderstorm',
    gradient: 'linear-gradient(135deg, #475569, #581c87)',
  },
  SMOG: {
    icon: Haze,
    label: 'Smog',
    gradient: 'linear-gradient(135deg, #ca8a04, #92400e)',
  },
  FOGGY: {
    icon: CloudFog,
    label: 'Foggy',
    gradient: 'linear-gradient(135deg, #d1d5db, #6b7280)',
  },
  XMAS: {
    icon: Snowflake,
    label: 'Christmas',
    gradient: 'linear-gradient(135deg, #f87171, #16a34a)',
  },
  SNOWLIGHT: {
    icon: CloudSnow,
    label: 'Light Snow',
    gradient: 'linear-gradient(135deg, #bfdbfe, #94a3b8)',
  },
  BLIZZARD: {
    icon: Snowflake,
    label: 'Blizzard',
    gradient: 'linear-gradient(135deg, #93c5fd, #4338ca)',
  },
  SNOW: {
    icon: CloudSnow,
    label: 'Snow',
    gradient: 'linear-gradient(135deg, #dbeafe, #60a5fa)',
  },
  NEUTRAL: {
    icon: Cloud,
    label: 'Neutral',
    gradient: 'linear-gradient(135deg, #d1d5db, #9ca3af)',
  },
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

export function simulateTemperature(weather: WeatherType, hour: number): number {
  const { min, max } = WEATHER_TEMPS[weather];
  const timeRad = ((hour - 2) / 24) * 2 * Math.PI;
  const timeFactor = (Math.sin(timeRad - Math.PI / 2) + 1) / 2;
  return Math.round(min + (max - min) * timeFactor);
}

export function windDirectionLabel(degrees: number): string {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(degrees / 45) % 8];
}
