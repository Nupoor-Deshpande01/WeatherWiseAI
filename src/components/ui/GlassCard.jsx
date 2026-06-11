export function GlassCard({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`glass rounded-2xl p-5 md:p-6 transition-all duration-300 ${
        hover ? 'hover:bg-white/12 hover:border-white/25 hover:shadow-lg hover:shadow-sky-500/5' : ''
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      {Icon && (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10">
          <Icon className="h-5 w-5 text-sky-300" aria-hidden="true" />
        </div>
      )}
      <div>
        <h2 className="font-display text-lg font-semibold tracking-tight text-white md:text-xl">
          {title}
        </h2>
        {subtitle && <p className="mt-0.5 text-sm text-white/60">{subtitle}</p>}
      </div>
    </div>
  );
}

export function Badge({ children, variant = 'default' }) {
  const variants = {
    default: 'bg-white/10 text-white/80',
    excellent: 'bg-emerald-500/20 text-emerald-300',
    good: 'bg-sky-500/20 text-sky-300',
    fair: 'bg-yellow-500/20 text-yellow-300',
    poor: 'bg-red-500/20 text-red-300',
  };

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${variants[variant] ?? variants.default}`}>
      {children}
    </span>
  );
}
