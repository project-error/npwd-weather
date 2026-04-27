export type WeatherType =
  | 'CLEAR'
  | 'EXTRASUNNY'
  | 'CLOUDS'
  | 'OVERCAST'
  | 'RAIN'
  | 'CLEARING'
  | 'THUNDER'
  | 'SMOG'
  | 'FOGGY'
  | 'XMAS'
  | 'SNOWLIGHT'
  | 'BLIZZARD'
  | 'SNOW'
  | 'NEUTRAL';

export interface WeatherData {
  currentWeather: WeatherType;
  nextWeather: WeatherType;
  transitionProgress: number;
  hours: number;
  minutes: number;
  windSpeed: number;
  windDirection: number;
  rainLevel: number;
  temperature: number;
  feelsLike: number;
}
