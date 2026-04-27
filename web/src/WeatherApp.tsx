import { AppContainer } from '@npwd/sdk';
import { AppBar, Spinner } from '@npwd/keyos';
import { motion } from 'motion/react';
import { Wind, Droplets, Clock } from 'lucide-react';
import { useWeatherData } from './hooks/useWeather';
import {
  WEATHER_CONFIG,
  simulateTemperature,
  windDirectionLabel,
} from './lib/weather-config';
import type { WeatherData, WeatherType } from '../../shared/types';

function ForecastHour({
  hour,
  weather,
  temp,
}: {
  hour: number;
  weather: WeatherType;
  temp: number;
}) {
  const config = WEATHER_CONFIG[weather];
  const Icon = config.icon;
  const displayHour = hour % 24;

  return (
    <div className="flex shrink-0 flex-col items-center gap-1.5 rounded-xl bg-primary/5 px-3 py-2.5">
      <span className="text-xs text-muted-foreground">
        {displayHour.toString().padStart(2, '0')}:00
      </span>
      <Icon className="h-5 w-5 text-foreground/80" />
      <span className="text-sm font-medium">{temp}°</span>
    </div>
  );
}

function buildForecast(data: WeatherData) {
  const items: { hour: number; weather: WeatherType; temp: number }[] = [];
  const hoursUntilTransition =
    data.transitionProgress > 0
      ? Math.max(1, Math.round((1 - data.transitionProgress) * 6))
      : 6;

  for (let i = 1; i <= 8; i++) {
    const futureHour = data.hours + i;
    const weather = i < hoursUntilTransition ? data.currentWeather : data.nextWeather;
    const temp = simulateTemperature(weather, futureHour % 24);
    items.push({ hour: futureHour, weather, temp });
  }

  return items;
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-1 flex-col items-center gap-1 rounded-xl bg-primary/5 py-3">
      {icon}
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold">{value}</span>
    </div>
  );
}

export function WeatherApp() {
  const { data, error } = useWeatherData();

  if (error && !data) {
    return (
      <AppContainer className="flex h-full flex-col">
        <AppBar title="Weather" />
        <div className="flex flex-1 items-center justify-center">
          <p className="text-sm text-muted-foreground">Failed to load weather data</p>
        </div>
      </AppContainer>
    );
  }

  if (!data) {
    return (
      <AppContainer className="flex h-full flex-col">
        <AppBar title="Weather" />
        <div className="flex flex-1 items-center justify-center">
          <Spinner />
        </div>
      </AppContainer>
    );
  }

  const config = WEATHER_CONFIG[data.currentWeather];
  const Icon = config.icon;
  const forecast = buildForecast(data);
  const timeStr = `${data.hours.toString().padStart(2, '0')}:${data.minutes.toString().padStart(2, '0')}`;

  return (
    <AppContainer className="flex h-full flex-col">
      <AppBar title="Weather" />

      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center gap-1 rounded-2xl px-6 py-8"
          style={{ background: config.gradient }}
        >
          <Icon className="mb-2 h-16 w-16 text-white drop-shadow-md" />
          <span className="text-5xl font-light tracking-tight text-white drop-shadow-sm">
            {data.temperature}°C
          </span>
          <span className="text-lg font-medium text-white/90">{config.label}</span>
          <span className="text-sm text-white/70">Feels like {data.feelsLike}°C</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex gap-3"
        >
          <StatCard
            icon={<Wind className="h-4 w-4 text-muted-foreground" />}
            label="Wind"
            value={`${data.windSpeed} m/s ${windDirectionLabel(data.windDirection)}`}
          />
          <StatCard
            icon={<Droplets className="h-4 w-4 text-muted-foreground" />}
            label="Rain"
            value={`${Math.round(data.rainLevel * 100)}%`}
          />
          <StatCard
            icon={<Clock className="h-4 w-4 text-muted-foreground" />}
            label="Time"
            value={timeStr}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="mb-2 text-sm font-medium text-muted-foreground">Forecast</h3>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {forecast.map((item) => (
              <ForecastHour
                key={item.hour}
                hour={item.hour}
                weather={item.weather}
                temp={item.temp}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </AppContainer>
  );
}
