import { AlertCircle, MapPin, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

export function ErrorState({ title, message, onRetry, showLocationHint = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto flex max-w-lg flex-col items-center px-4 py-16 text-center"
      role="alert"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/15">
        <AlertCircle className="h-8 w-8 text-red-400" aria-hidden="true" />
      </div>
      <h2 className="font-display text-xl font-semibold text-white">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-white/60">{message}</p>

      {showLocationHint && (
        <p className="mt-3 flex items-center gap-1.5 text-xs text-white/40">
          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
          Try searching for your city in the search bar above
        </p>
      )}

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/20"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Try Again
        </button>
      )}
    </motion.div>
  );
}
