import { motion } from 'framer-motion';
import { MapPin, Thermometer } from 'lucide-react';
import { getWeatherInfo, getMascotType, formatDayName } from '../../utils/weatherHelpers';
import { WeatherMascot } from '../mascots/WeatherMascot';

export function CurrentWeather({ weather, locationLabel }) {
  const { current, daily, timezone } = weather;
  const info = getWeatherInfo(current.weather_code);
  const mascotType = getMascotType(current.weather_code, current.is_day);
  const todayName = formatDayName(daily.time[0], timezone);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-strong relative overflow-hidden rounded-3xl p-6 md:p-8"
      aria-label="Current weather conditions"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-400/10 blur-3xl" />

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex-1">
          <div className="mb-2 flex items-center gap-2 text-sm text-white/60">
            <MapPin className="h-4 w-4 text-sky-400" aria-hidden="true" />
            <span>{locationLabel}</span>
          </div>
          <p className="text-sm font-medium text-sky-300/80">{todayName}</p>
          <h1 className="mt-1 font-display text-6xl font-bold tracking-tight md:text-7xl">
            {Math.round(current.temperature_2m)}°
          </h1>
          <p className="mt-2 text-lg text-white/80">{info.label}</p>
          <div className="mt-3 flex items-center gap-2 text-sm text-white/50">
            <Thermometer className="h-4 w-4" aria-hidden="true" />
            <span>Feels like {Math.round(current.apparent_temperature)}°</span>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <WeatherMascot type={mascotType} />
        </div>
      </div>
    </motion.section>
  );
}
