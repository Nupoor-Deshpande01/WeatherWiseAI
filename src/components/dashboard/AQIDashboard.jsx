import { motion } from 'framer-motion';
import { Wind, AlertTriangle } from 'lucide-react';
import { GlassCard, SectionTitle } from '../ui/GlassCard';
import { getAqiInfo } from '../../utils/weatherHelpers';

const POLLUTANTS = [
  { key: 'pm2_5', label: 'PM2.5', unit: 'µg/m³' },
  { key: 'pm10', label: 'PM10', unit: 'µg/m³' },
  { key: 'ozone', label: 'Ozone', unit: 'µg/m³' },
  { key: 'nitrogen_dioxide', label: 'NO₂', unit: 'µg/m³' },
  { key: 'sulphur_dioxide', label: 'SO₂', unit: 'µg/m³' },
  { key: 'carbon_monoxide', label: 'CO', unit: 'µg/m³' },
];

export function AQIDashboard({ airQuality }) {
  const aqi = airQuality?.current?.us_aqi;
  const aqiInfo = getAqiInfo(aqi);
  const gaugePercent = aqi != null ? Math.min(100, (aqi / 300) * 100) : 0;

  return (
    <GlassCard>
      <SectionTitle icon={Wind} title="Air Quality Index" subtitle="Real-time pollution levels" />

      <div className="mb-6 text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative mx-auto mb-3 flex h-32 w-32 items-center justify-center"
        >
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
            <motion.circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              strokeLinecap="round"
              className={aqiInfo.color}
              strokeDasharray={`${2 * Math.PI * 50}`}
              initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 50 * (1 - gaugePercent / 100) }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-3xl font-bold">{aqi ?? '—'}</span>
            <span className={`text-xs font-medium ${aqiInfo.color}`}>{aqiInfo.label}</span>
          </div>
        </motion.div>
        <p className="text-sm text-white/60">{aqiInfo.description}</p>
      </div>

      {aqi != null && aqi > 100 && (
        <div className="mb-4 flex items-start gap-2 rounded-xl bg-orange-500/10 px-3 py-2.5 ring-1 ring-orange-400/20">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" aria-hidden="true" />
          <p className="text-xs text-orange-300/90">
            Consider limiting prolonged outdoor exertion. Sensitive groups should reduce outdoor activity.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3" role="list" aria-label="Pollutant levels">
        {POLLUTANTS.map((pollutant, i) => {
          const value = airQuality?.current?.[pollutant.key];
          return (
            <motion.div
              key={pollutant.key}
              role="listitem"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl bg-white/5 px-3 py-2.5 text-center"
            >
              <p className="text-[10px] uppercase tracking-wider text-white/40">{pollutant.label}</p>
              <p className="mt-0.5 text-sm font-semibold">
                {value != null ? value.toFixed(1) : '—'}
              </p>
              <p className="text-[10px] text-white/30">{pollutant.unit}</p>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
