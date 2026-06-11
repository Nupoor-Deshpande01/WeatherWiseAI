import { motion } from 'framer-motion';
import { Heart, Droplets, Sparkles, Umbrella, Activity } from 'lucide-react';
import { GlassCard, SectionTitle } from '../ui/GlassCard';
import { generateSelfCareTips } from '../../utils/selfCareAssistant';

const CATEGORY_ICONS = {
  hydration: Droplets,
  skincare: Sparkles,
  rain: Umbrella,
  health: Activity,
};

const PRIORITY_STYLES = {
  high: 'border-red-400/20 bg-red-500/5',
  medium: 'border-yellow-400/20 bg-yellow-500/5',
  low: 'border-white/10 bg-white/5',
};

export function SelfCareAssistant({ weather }) {
  const tips = generateSelfCareTips({
    current: weather.current,
    hourly: weather.hourly,
    daily: weather.daily,
  });

  return (
    <GlassCard>
      <SectionTitle
        icon={Heart}
        title="Self Care Assistant"
        subtitle="Personalized wellness tips for today"
      />

      <div className="space-y-3" role="list" aria-label="Self care recommendations">
        {tips.map((tip, i) => {
          const Icon = CATEGORY_ICONS[tip.category] ?? Heart;
          return (
            <motion.div
              key={`${tip.title}-${i}`}
              role="listitem"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              className={`rounded-xl border p-3.5 ${PRIORITY_STYLES[tip.priority]}`}
            >
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10">
                  <Icon className="h-4 w-4 text-pink-300" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{tip.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-white/60">{tip.text}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
