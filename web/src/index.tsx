import { CloudSun } from 'lucide-react';
import { WeatherApp } from './WeatherApp';
import { WeatherWidget } from './widgets/WeatherWidget';

export default WeatherApp;
export const icon = CloudSun;
export const widgets = [
  {
    id: 'weather-current',
    nameKey: 'Weather',
    sizes: ['small', 'medium'],
    component: WeatherWidget,
  },
];
