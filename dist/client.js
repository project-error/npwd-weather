var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// client/client.ts
var WEATHER_HASHES = {
  916995460: "CLEAR",
  2544503417: "EXTRASUNNY",
  821931868: "CLOUDS",
  3146353965: "OVERCAST",
  1420204096: "RAIN",
  1840358669: "CLEARING",
  3061285535: "THUNDER",
  2876600576: "SMOG",
  3592150529: "FOGGY",
  2865350805: "XMAS",
  603685163: "SNOWLIGHT",
  669657108: "BLIZZARD",
  4021743606: "SNOW",
  2764706598: "NEUTRAL"
};
var WEATHER_TEMPS = {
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
  NEUTRAL: { min: 18, max: 24 }
};
function weatherFromHash(hash) {
  return WEATHER_HASHES[hash >>> 0] ?? "CLEAR";
}
__name(weatherFromHash, "weatherFromHash");
function simulateTemperature(weather, hour) {
  const { min, max } = WEATHER_TEMPS[weather];
  const timeRad = (hour - 2) / 24 * 2 * Math.PI;
  const timeFactor = (Math.sin(timeRad - Math.PI / 2) + 1) / 2;
  return min + (max - min) * timeFactor;
}
__name(simulateTemperature, "simulateTemperature");
function windChillAdjust(temp, windSpeed) {
  return temp - windSpeed / 5;
}
__name(windChillAdjust, "windChillAdjust");
RegisterNuiCallback("weather:getData", (_data, cb) => {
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
  const data = {
    currentWeather,
    nextWeather,
    transitionProgress: progress,
    hours,
    minutes,
    windSpeed: Math.round(windSpeed * 10) / 10,
    windDirection: Math.round(windDirection),
    rainLevel,
    temperature: Math.round(temperature),
    feelsLike: Math.round(feelsLike)
  };
  cb({ ok: true, data });
});
