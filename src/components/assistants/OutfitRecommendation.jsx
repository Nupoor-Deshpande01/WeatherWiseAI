import { motion } from 'framer-motion';
import { Shirt, Sparkles } from 'lucide-react';
import { GlassCard, SectionTitle } from '../ui/GlassCard';
import { recommendOutfit } from '../../utils/outfitEngine';

export function OutfitRecommendation({ weather }) {
  const outfit = recommendOutfit({
    current: weather.current,
    daily: weather.daily,
  });

  const comfortColors = {
    hot: 'text-orange-400',
    comfortable: 'text-emerald-400',
    cool: 'text-sky-400',
    cold: 'text-indigo-400',
    freezing: 'text-violet-400',
  };

  return (
    <GlassCard>
      <SectionTitle
        icon={Shirt}
        title="Outfit Recommendation"
        subtitle={`Feels like ${outfit.effectiveTemp}° — ${outfit.comfort}`}
      />

      <p className="mb-4 text-sm leading-relaxed text-white/70">{outfit.summary}</p>

      <div className="space-y-4">
        <OutfitSection title="Layers" items={outfit.layers} delay={0.1} />
        {outfit.accessories.length > 0 && (
          <OutfitSection title="Accessories" items={outfit.accessories} delay={0.2} />
        )}
        <OutfitSection title="Footwear" items={outfit.footwear} delay={0.3} />
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
        <Sparkles className={`h-4 w-4 ${comfortColors[outfit.comfort] ?? 'text-white/60'}`} aria-hidden="true" />
        <span className={`text-xs font-medium capitalize ${comfortColors[outfit.comfort] ?? 'text-white/60'}`}>
          Comfort level: {outfit.comfort}
        </span>
      </div>
    </GlassCard>
  );
}

function OutfitSection({ title, items, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
    >
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-white/40">{title}</h3>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2 text-sm text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400/60" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
