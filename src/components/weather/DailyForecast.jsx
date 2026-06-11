import { motion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { GlassCard, SectionTitle } from '../ui/GlassCard';
import { getWeatherInfo, formatDay, isToday } from '../../utils/weatherHelpers';

export function DailyForecast({ weather }) {
  const { daily, timezone } = weather;

  return (
    <GlassCard>
      <SectionTitle icon={CalendarDays} title="7-Day Forecast" subtitle="Plan your week ahead" />
      <div className="space-y-2" role="list" aria-label="7-day forecast">
        {daily.time.map((date, i) => {
          const info = getWeatherInfo(daily.weather_code[i]);
          const today = isToday(date, timezone);

          return (
            <motion.div
              key={date}
              role="listitem"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition hover:bg-white/5 ${
                today ? 'bg-sky-500/10 ring-1 ring-sky-400/20' : ''
              }`}
            >
              <span className="w-24 shrink-0 text-sm font-medium text-white/80">
                {today ? 'Today' : formatDay(date, timezone)}
              </span>
              <span className="text-lg" aria-hidden="true">
                {info.category === 'clear' ? '☀️' : info.category === 'rainy' ? '🌧️' : info.category === 'storm' ? '⛈️' : info.category === 'snowy' ? '❄️' : '☁️'}
              </span>
              <div className="flex flex-1 items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-sky-400 to-indigo-400"
                    style={{
                      width: `${Math.min(100, ((daily.temperature_2m_max[i] - daily.temperature_2m_min[i]) / 30) * 100 + 30)}%`,
                    }}
                  />
                </div>
              </div>
              <span className="w-8 text-right text-sm text-white/50">
                {Math.round(daily.temperature_2m_min[i])}°
              </span>
              <span className="w-8 text-right text-sm font-semibold">
                {Math.round(daily.temperature_2m_max[i])}°
              </span>
              <span className="w-10 text-right text-xs text-sky-300/70">
                {daily.precipitation_probability_max[i]}%
              </span>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
