import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';
import { GlassCard, SectionTitle } from '../ui/GlassCard';
import { getWeatherInfo, formatTime } from '../../utils/weatherHelpers';

export function HourlyForecast({ weather }) {
  const { hourly, timezone } = weather;
  const now = new Date(weather.current.time).getTime();
  const hours = hourly.time
    .map((time, i) => ({
      time,
      temp: hourly.temperature_2m[i],
      rainProb: hourly.precipitation_probability[i],
      code: hourly.weather_code[i],
      isDay: hourly.is_day[i],
    }))
    .filter((h) => new Date(h.time).getTime() >= now - 1800000)
    .slice(0, 24);

  return (
    <GlassCard>
      <SectionTitle icon={Clock} title="Hourly Forecast" subtitle="Next 24 hours" />
      <div
        className="scrollbar-thin -mx-2 flex gap-3 overflow-x-auto px-2 pb-2"
        role="list"
        aria-label="Hourly forecast"
      >
        {hours.map((hour, index) => {
          const info = getWeatherInfo(hour.code);
          return (
            <motion.div
              key={hour.time}
              role="listitem"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className="flex min-w-[72px] flex-col items-center gap-2 rounded-xl bg-white/5 px-3 py-3 text-center transition hover:bg-white/10"
            >
              <span className="text-xs text-white/50">
                {index === 0 ? 'Now' : formatTime(hour.time, timezone)}
              </span>
              <WeatherIcon category={info.category} isDay={hour.isDay} />
              <span className="text-sm font-semibold">{Math.round(hour.temp)}°</span>
              <span className="text-[10px] text-sky-300/70">{hour.rainProb}%</span>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}

function WeatherIcon({ category, isDay }) {
  const icons = {
    clear: isDay ? '☀️' : '🌙',
    cloudy: '☁️',
    rainy: '🌧️',
    storm: '⛈️',
    snowy: '❄️',
  };
  return <span className="text-xl" aria-hidden="true">{icons[category] ?? '☁️'}</span>;
}
