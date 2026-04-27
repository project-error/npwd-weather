import type { FC } from 'react';
import type { WidgetComponentProps } from '@npwd/sdk';
import { Wind, Droplets } from 'lucide-react';
import { useWeatherData } from '../hooks/useWeather';
import { WEATHER_CONFIG } from '../lib/weather-config';

export const WeatherWidget: FC<WidgetComponentProps> = ({ size }) => {
  const { data } = useWeatherData();

  if (!data) {
    return (
      <div className="flex h-full w-full items-center justify-center">
        <span className="text-xs text-muted-foreground">--°</span>
      </div>
    );
  }

  const config = WEATHER_CONFIG[data.currentWeather];
  const Icon = config.icon;

  if (size === 'small') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-0.5 p-3">
        <Icon className="mb-1 h-8 w-8 text-foreground/80" />
        <span className="text-2xl font-light tabular-nums tracking-tight">
          {data.temperature}°
        </span>
        <span className="text-[10px] text-muted-foreground">{config.label}</span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-between p-4">
      <div className="flex items-center gap-3">
        <Icon className="h-10 w-10 text-foreground/80" />
        <div>
          <div className="text-2xl font-light tabular-nums tracking-tight">
            {data.temperature}°C
          </div>
          <div className="text-xs text-muted-foreground">{config.label}</div>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1 text-xs text-muted-foreground">
        <div className="flex items-center gap-1">
          <Wind className="h-3 w-3" />
          <span>{data.windSpeed} m/s</span>
        </div>
        <div className="flex items-center gap-1">
          <Droplets className="h-3 w-3" />
          <span>{Math.round(data.rainLevel * 100)}%</span>
        </div>
      </div>
    </div>
  );
};
