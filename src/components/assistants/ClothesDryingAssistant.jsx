import { motion } from 'framer-motion';
import { Wind, Clock, Timer } from 'lucide-react';
import { GlassCard, SectionTitle, Badge } from '../ui/GlassCard';
import { analyzeDryingConditions } from '../../utils/dryingAssistant';

export function ClothesDryingAssistant({ weather }) {
  const analysis = analyzeDryingConditions(weather.hourly, weather.timezone);

  return (
    <GlassCard>
      <SectionTitle
        icon={Wind}
        title="Smart Clothes Drying"
        subtitle="AI-powered drying time analysis"
      />

      <p className="mb-4 text-sm leading-relaxed text-white/70">{analysis.summary}</p>

      {analysis.estimate && (
        <div className="mb-5 flex items-center gap-4 rounded-xl bg-emerald-500/10 px-4 py-3 ring-1 ring-emerald-400/20">
          <Timer className="h-8 w-8 text-emerald-400" aria-hidden="true" />
          <div>
            <p className="text-xs text-emerald-300/70">Estimated drying time</p>
            <p className="font-display text-2xl font-bold text-emerald-300">
              ~{analysis.estimate.hours}h
              <span className="ml-2 text-sm font-normal text-emerald-400/70">
                ({analysis.estimate.label})
              </span>
            </p>
          </div>
        </div>
      )}

      {analysis.slots.length > 0 ? (
        <div>
          <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/40">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            Best Drying Windows
          </h3>
          <div className="space-y-2">
            {analysis.slots.map((slot, i) => (
              <motion.div
                key={slot.time}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5"
              >
                <div>
                  <p className="text-sm font-medium">{slot.label}</p>
                  <p className="text-xs text-white/40">
                    {slot.humidity}% humidity · {slot.rainProb}% rain · UV {slot.uv.toFixed(1)}
                  </p>
                </div>
                <Badge variant={slot.rating}>{slot.rating}</Badge>
              </motion.div>
            ))}
          </div>
        </div>
      ) : (
        <p className="rounded-xl bg-yellow-500/10 px-4 py-3 text-sm text-yellow-300/80">
          No optimal outdoor drying windows found in the next 12 hours. Indoor drying recommended.
        </p>
      )}
    </GlassCard>
  );
}
