var __npwd_ext_weather = (function (exports, lucideReact, jsxRuntime, sdk, keyos, react$1, react) {
  'use strict';

  const MOCK_WEATHER = {
    currentWeather: "CLEAR",
    nextWeather: "CLOUDS",
    transitionProgress: 0.3,
    hours: 14,
    minutes: 30,
    windSpeed: 12.5,
    windDirection: 225,
    rainLevel: 0,
    temperature: 28,
    feelsLike: 26
  };
  const mockHandlers = {
    "weather:getData": () => ({ ok: true, data: MOCK_WEATHER })
  };

  const fetchNui = sdk.createFetchNui("npwd-weather");
  async function weatherApi(event, data) {
    if (sdk.isBrowserMode) {
      const handler = mockHandlers[event];
      if (!handler) throw new Error(`No mock for ${event}`);
      const result2 = handler(data);
      if (!result2.ok) throw new Error(result2.error || "Request failed");
      return result2.data;
    }
    const result = await fetchNui(event, data);
    if (!result.ok) throw new Error(result.error || "Request failed");
    return result.data;
  }
  function useWeatherData(intervalMs = 3e4) {
    const [data, setData] = react.useState(null);
    const [error, setError] = react.useState(null);
    react.useEffect(() => {
      let mounted = true;
      const poll = () => {
        weatherApi("weather:getData").then((d) => {
          if (mounted) {
            setData(d);
            setError(null);
          }
        }).catch((e) => {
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

  const WEATHER_CONFIG = {
    EXTRASUNNY: {
      icon: lucideReact.Sun,
      label: "Extra Sunny",
      gradient: "linear-gradient(135deg, #f59e0b, #ea580c)"
    },
    CLEAR: {
      icon: lucideReact.Sun,
      label: "Clear",
      gradient: "linear-gradient(135deg, #38bdf8, #3b82f6)"
    },
    CLOUDS: {
      icon: lucideReact.CloudSun,
      label: "Partly Cloudy",
      gradient: "linear-gradient(135deg, #7dd3fc, #94a3b8)"
    },
    OVERCAST: {
      icon: lucideReact.Cloud,
      label: "Overcast",
      gradient: "linear-gradient(135deg, #94a3b8, #6b7280)"
    },
    RAIN: {
      icon: lucideReact.CloudRain,
      label: "Rain",
      gradient: "linear-gradient(135deg, #64748b, #1d4ed8)"
    },
    CLEARING: {
      icon: lucideReact.CloudSun,
      label: "Clearing",
      gradient: "linear-gradient(135deg, #7dd3fc, #60a5fa)"
    },
    THUNDER: {
      icon: lucideReact.CloudLightning,
      label: "Thunderstorm",
      gradient: "linear-gradient(135deg, #475569, #581c87)"
    },
    SMOG: {
      icon: lucideReact.Haze,
      label: "Smog",
      gradient: "linear-gradient(135deg, #ca8a04, #92400e)"
    },
    FOGGY: {
      icon: lucideReact.CloudFog,
      label: "Foggy",
      gradient: "linear-gradient(135deg, #d1d5db, #6b7280)"
    },
    XMAS: {
      icon: lucideReact.Snowflake,
      label: "Christmas",
      gradient: "linear-gradient(135deg, #f87171, #16a34a)"
    },
    SNOWLIGHT: {
      icon: lucideReact.CloudSnow,
      label: "Light Snow",
      gradient: "linear-gradient(135deg, #bfdbfe, #94a3b8)"
    },
    BLIZZARD: {
      icon: lucideReact.Snowflake,
      label: "Blizzard",
      gradient: "linear-gradient(135deg, #93c5fd, #4338ca)"
    },
    SNOW: {
      icon: lucideReact.CloudSnow,
      label: "Snow",
      gradient: "linear-gradient(135deg, #dbeafe, #60a5fa)"
    },
    NEUTRAL: {
      icon: lucideReact.Cloud,
      label: "Neutral",
      gradient: "linear-gradient(135deg, #d1d5db, #9ca3af)"
    }
  };
  const WEATHER_TEMPS = {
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
  function simulateTemperature(weather, hour) {
    const { min, max } = WEATHER_TEMPS[weather];
    const timeRad = (hour - 2) / 24 * 2 * Math.PI;
    const timeFactor = (Math.sin(timeRad - Math.PI / 2) + 1) / 2;
    return Math.round(min + (max - min) * timeFactor);
  }
  function windDirectionLabel(degrees) {
    const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return dirs[Math.round(degrees / 45) % 8];
  }

  function ForecastHour({
    hour,
    weather,
    temp
  }) {
    const config = WEATHER_CONFIG[weather];
    const Icon = config.icon;
    const displayHour = hour % 24;
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex shrink-0 flex-col items-center gap-1.5 rounded-xl bg-primary/5 px-3 py-2.5", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-xs text-muted-foreground", children: [
        displayHour.toString().padStart(2, "0"),
        ":00"
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: "h-5 w-5 text-foreground/80" }),
      /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-sm font-medium", children: [
        temp,
        "°"
      ] })
    ] });
  }
  function buildForecast(data) {
    const items = [];
    const hoursUntilTransition = data.transitionProgress > 0 ? Math.max(1, Math.round((1 - data.transitionProgress) * 6)) : 6;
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
    value
  }) {
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-1 flex-col items-center gap-1 rounded-xl bg-primary/5 py-3", children: [
      icon,
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-sm font-semibold", children: value })
    ] });
  }
  function WeatherApp() {
    const { data, error } = useWeatherData();
    if (error && !data) {
      return /* @__PURE__ */ jsxRuntime.jsxs(sdk.AppContainer, { className: "flex h-full flex-col", children: [
        /* @__PURE__ */ jsxRuntime.jsx(keyos.AppBar, { title: "Weather" }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-1 items-center justify-center", children: /* @__PURE__ */ jsxRuntime.jsx("p", { className: "text-sm text-muted-foreground", children: "Failed to load weather data" }) })
      ] });
    }
    if (!data) {
      return /* @__PURE__ */ jsxRuntime.jsxs(sdk.AppContainer, { className: "flex h-full flex-col", children: [
        /* @__PURE__ */ jsxRuntime.jsx(keyos.AppBar, { title: "Weather" }),
        /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex flex-1 items-center justify-center", children: /* @__PURE__ */ jsxRuntime.jsx(keyos.Spinner, {}) })
      ] });
    }
    const config = WEATHER_CONFIG[data.currentWeather];
    const Icon = config.icon;
    const forecast = buildForecast(data);
    const timeStr = `${data.hours.toString().padStart(2, "0")}:${data.minutes.toString().padStart(2, "0")}`;
    return /* @__PURE__ */ jsxRuntime.jsxs(sdk.AppContainer, { className: "flex h-full flex-col", children: [
      /* @__PURE__ */ jsxRuntime.jsx(keyos.AppBar, { title: "Weather" }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-1 flex-col gap-4 overflow-y-auto px-4 pb-6", children: [
        /* @__PURE__ */ jsxRuntime.jsxs(
          react$1.motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            className: "flex flex-col items-center gap-1 rounded-2xl px-6 py-8",
            style: { background: config.gradient },
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: "mb-2 h-16 w-16 text-white drop-shadow-md" }),
              /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-5xl font-light tracking-tight text-white drop-shadow-sm", children: [
                data.temperature,
                "°C"
              ] }),
              /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-lg font-medium text-white/90", children: config.label }),
              /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-sm text-white/70", children: [
                "Feels like ",
                data.feelsLike,
                "°C"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsxs(
          react$1.motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.05 },
            className: "flex gap-3",
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Wind, { className: "h-4 w-4 text-muted-foreground" }),
                  label: "Wind",
                  value: `${data.windSpeed} m/s ${windDirectionLabel(data.windDirection)}`
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Droplets, { className: "h-4 w-4 text-muted-foreground" }),
                  label: "Rain",
                  value: `${Math.round(data.rainLevel * 100)}%`
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(
                StatCard,
                {
                  icon: /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Clock, { className: "h-4 w-4 text-muted-foreground" }),
                  label: "Time",
                  value: timeStr
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsxs(
          react$1.motion.div,
          {
            initial: { opacity: 0, y: 10 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.1 },
            children: [
              /* @__PURE__ */ jsxRuntime.jsx("h3", { className: "mb-2 text-sm font-medium text-muted-foreground", children: "Forecast" }),
              /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex gap-2 overflow-x-auto pb-1", children: forecast.map((item) => /* @__PURE__ */ jsxRuntime.jsx(
                ForecastHour,
                {
                  hour: item.hour,
                  weather: item.weather,
                  temp: item.temp
                },
                item.hour
              )) })
            ]
          }
        )
      ] })
    ] });
  }

  const WeatherWidget = ({ size }) => {
    const { data } = useWeatherData();
    if (!data) {
      return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex h-full w-full items-center justify-center", children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-xs text-muted-foreground", children: "--°" }) });
    }
    const config = WEATHER_CONFIG[data.currentWeather];
    const Icon = config.icon;
    if (size === "small") {
      return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex h-full w-full flex-col items-center justify-center gap-0.5 p-3", children: [
        /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: "mb-1 h-8 w-8 text-foreground/80" }),
        /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "text-2xl font-light tabular-nums tracking-tight", children: [
          data.temperature,
          "°"
        ] }),
        /* @__PURE__ */ jsxRuntime.jsx("span", { className: "text-[10px] text-muted-foreground", children: config.label })
      ] });
    }
    return /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex h-full w-full items-center justify-between p-4", children: [
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntime.jsx(Icon, { className: "h-10 w-10 text-foreground/80" }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "text-2xl font-light tabular-nums tracking-tight", children: [
            data.temperature,
            "°C"
          ] }),
          /* @__PURE__ */ jsxRuntime.jsx("div", { className: "text-xs text-muted-foreground", children: config.label })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex flex-col items-end gap-1 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Wind, { className: "h-3 w-3" }),
          /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
            data.windSpeed,
            " m/s"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs("div", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ jsxRuntime.jsx(lucideReact.Droplets, { className: "h-3 w-3" }),
          /* @__PURE__ */ jsxRuntime.jsxs("span", { children: [
            Math.round(data.rainLevel * 100),
            "%"
          ] })
        ] })
      ] })
    ] });
  };

  const icon = lucideReact.CloudSun;
  const widgets = [
    {
      id: "weather-current",
      nameKey: "Weather",
      sizes: ["small", "medium"],
      component: WeatherWidget
    }
  ];

  exports.default = WeatherApp;
  exports.icon = icon;
  exports.widgets = widgets;

  Object.defineProperties(exports, { __esModule: { value: true }, [Symbol.toStringTag]: { value: 'Module' } });

  return exports;

})({}, __npwd_lucideReact, __npwd_jsxRuntime, __npwd_sdk, __npwd_keyos, __npwd_motionReact, __npwd_React);
