import { motion } from 'framer-motion';
import { Droplets, Wind, Sun, CloudRain } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { getUvLevel, getWindDirection } from '../../utils/weatherHelpers';

const stats = [
  { key: 'humidity', icon: Droplets, label: 'Humidity', unit: '%', color: 'text-sky-400' },
  { key: 'wind', icon: Wind, label: 'Wind', unit: ' km/h', color: 'text-teal-400' },
  { key: 'uv', icon: Sun, label: 'UV Index', unit: '', color: 'text-amber-400' },
  { key: 'rain', icon: CloudRain, label: 'Rain Chance', unit: '%', color: 'text-indigo-400' },
];

export function WeatherStats({ weather }) {
  const { current, hourly, daily } = weather;
  const uvInfo = getUvLevel(current.uv_index);
  const rainProb = hourly.precipitation_probability?.[0] ?? daily.precipitation_probability_max?.[0] ?? 0;

  const values = {
    humidity: Math.round(current.relative_humidity_2m),
    wind: `${Math.round(current.wind_speed_10m)} ${getWindDirection(current.wind_direction_10m)}`,
    uv: current.uv_index.toFixed(1),
    rain: Math.round(rainProb),
  };

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4" role="list" aria-label="Weather statistics">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.key}
            role="listitem"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.08 }}
          >
            <GlassCard className="!p-4 text-center" hover={false}>
              <Icon className={`mx-auto mb-2 h-5 w-5 ${stat.color}`} aria-hidden="true" />
              <p className="text-xs text-white/50">{stat.label}</p>
              <p className="mt-1 font-display text-xl font-bold">
                {values[stat.key]}
                {stat.key !== 'wind' && stat.key !== 'uv' ? stat.unit : stat.key === 'uv' ? '' : ''}
              </p>
              {stat.key === 'uv' && (
                <p className={`mt-1 text-[10px] font-medium ${uvInfo.color}`}>{uvInfo.label}</p>
              )}
            </GlassCard>
          </motion.div>
        );
      })}
    </div>
  );
}
