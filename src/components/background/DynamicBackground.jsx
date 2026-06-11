import { useEffect, useRef, useMemo } from 'react';
import { gsap } from 'gsap';

export function RainEffect() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const drops = Array.from({ length: 60 }, () => {
      const drop = document.createElement('div');
      drop.className = 'absolute w-px bg-linear-to-b from-transparent via-sky-300/40 to-sky-400/60 rounded-full pointer-events-none';
      drop.style.left = `${Math.random() * 100}%`;
      drop.style.height = `${Math.random() * 20 + 15}px`;
      drop.style.opacity = `${Math.random() * 0.5 + 0.2}`;
      container.appendChild(drop);
      return drop;
    });

    drops.forEach((drop) => {
      gsap.fromTo(
        drop,
        { y: -30, x: 0 },
        {
          y: window.innerHeight + 30,
          x: -20,
          duration: Math.random() * 0.6 + 0.4,
          repeat: -1,
          delay: Math.random() * 2,
          ease: 'none',
        }
      );
    });

    return () => drops.forEach((d) => d.remove());
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}

export function SunshineRays() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -right-20 -top-20 h-96 w-96 animate-[spin_60s_linear_infinite] opacity-30">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute left-1/2 top-1/2 h-48 w-1 origin-bottom bg-linear-to-t from-amber-400/0 via-amber-300/30 to-amber-200/50"
            style={{ transform: `rotate(${i * 30}deg) translateY(-50%)` }}
          />
        ))}
      </div>
      <div className="absolute right-10 top-10 h-32 w-32 rounded-full bg-amber-300/20 blur-3xl" />
      <div className="absolute right-20 top-20 h-20 w-20 rounded-full bg-yellow-200/30 blur-2xl animate-pulse" />
    </div>
  );
}

export function CloudsEffect() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white/5 blur-xl"
          style={{
            width: `${200 + i * 80}px`,
            height: `${80 + i * 30}px`,
            top: `${10 + i * 15}%`,
            left: `${-20 + i * 30}%`,
            animation: `float-cloud ${20 + i * 5}s ease-in-out infinite`,
            animationDelay: `${i * 3}s`,
          }}
        />
      ))}
      <style>{`
        @keyframes float-cloud {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(60vw); }
        }
      `}</style>
    </div>
  );
}

function pseudoRandom(seed) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

export function StarsEffect() {
  const stars = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        left: `${pseudoRandom(i * 4) * 100}%`,
        top: `${pseudoRandom(i * 4 + 1) * 70}%`,
        size: pseudoRandom(i * 4 + 2) * 2 + 1,
        delay: pseudoRandom(i * 4 + 3) * 3,
        duration: pseudoRandom(i * 4 + 4) * 2 + 2,
        opacity: pseudoRandom(i * 4 + 5) * 0.7 + 0.3,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute rounded-full bg-white animate-pulse"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            opacity: star.opacity,
          }}
        />
      ))}
    </div>
  );
}

export function LightningEffect() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 bg-white/0"
        style={{ animation: 'lightning-flash 8s ease-in-out infinite' }}
      />
      <style>{`
        @keyframes lightning-flash {
          0%, 89%, 91%, 93%, 100% { background-color: transparent; }
          90%, 92% { background-color: rgba(255,255,255,0.08); }
        }
      `}</style>
    </div>
  );
}

const THEMES = {
  sunny: {
    gradient: 'from-amber-500/30 via-orange-400/20 to-sky-600/40',
    base: 'from-sky-900 via-indigo-900 to-violet-950',
  },
  cloudy: {
    gradient: 'from-slate-400/20 via-gray-500/15 to-indigo-800/30',
    base: 'from-slate-800 via-slate-900 to-indigo-950',
  },
  rain: {
    gradient: 'from-slate-500/25 via-blue-600/20 to-indigo-900/40',
    base: 'from-slate-900 via-blue-950 to-indigo-950',
  },
  storm: {
    gradient: 'from-purple-900/30 via-slate-800/25 to-indigo-950/50',
    base: 'from-gray-950 via-purple-950 to-slate-950',
  },
  night: {
    gradient: 'from-indigo-900/20 via-violet-950/15 to-slate-950/30',
    base: 'from-slate-950 via-indigo-950 to-violet-950',
  },
};

export function DynamicBackground({ theme = 'cloudy' }) {
  const themeConfig = THEMES[theme] ?? THEMES.cloudy;

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div
        className={`absolute inset-0 bg-linear-to-br ${themeConfig.base} transition-all duration-1000`}
      />
      <div
        className={`absolute inset-0 bg-linear-to-t ${themeConfig.gradient} transition-all duration-1000`}
      />

      {theme === 'sunny' && <SunshineRays />}
      {theme === 'cloudy' && <CloudsEffect />}
      {theme === 'rain' && (
        <>
          <CloudsEffect />
          <RainEffect />
        </>
      )}
      {theme === 'storm' && (
        <>
          <CloudsEffect />
          <RainEffect />
          <LightningEffect />
        </>
      )}
      {theme === 'night' && <StarsEffect />}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.08),transparent_60%)]" />
    </div>
  );
}
