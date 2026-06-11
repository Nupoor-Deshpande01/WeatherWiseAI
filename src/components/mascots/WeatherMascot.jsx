import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

function BlinkingEyes({ left, right }) {
  return (
    <>
      <motion.ellipse
        cx={left.cx}
        cy={left.cy}
        rx="4"
        ry="5"
        fill="#1e293b"
        animate={{ ry: [5, 0.5, 5] }}
        transition={{ duration: 0.15, repeat: Infinity, repeatDelay: 4 }}
      />
      <motion.ellipse
        cx={right.cx}
        cy={right.cy}
        rx="4"
        ry="5"
        fill="#1e293b"
        animate={{ ry: [5, 0.5, 5] }}
        transition={{ duration: 0.15, repeat: Infinity, repeatDelay: 4 }}
      />
    </>
  );
}

export function SunnyMascot() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return undefined;
    gsap.to(ref.current, {
      y: -8,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, []);

  return (
    <motion.div
      ref={ref}
      className="relative"
      whileHover={{ scale: 1.05, rotate: 5 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <svg viewBox="0 0 120 120" className="h-28 w-28 md:h-36 md:w-36 drop-shadow-lg" aria-hidden="true">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <motion.line
            key={angle}
            x1="60"
            y1="10"
            x2="60"
            y2="2"
            stroke="#fde047"
            strokeWidth="3"
            strokeLinecap="round"
            transform={`rotate(${angle} 60 60)`}
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity, delay: angle / 360 }}
          />
        ))}
        <circle cx="60" cy="60" r="35" fill="#fde047" stroke="#fbbf24" strokeWidth="3" />
        <BlinkingEyes left={{ cx: 48, cy: 58 }} right={{ cx: 72, cy: 58 }} />
        <motion.path
          d="M 48 58 Q 60 68 72 58"
          stroke="#1e293b"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          animate={{ d: ['M 48 58 Q 60 68 72 58', 'M 48 60 Q 60 66 72 60', 'M 48 58 Q 60 68 72 58'] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <ellipse cx="32" cy="52" rx="6" ry="4" fill="#fbbf24" opacity="0.5" />
        <ellipse cx="88" cy="52" rx="6" ry="4" fill="#fbbf24" opacity="0.5" />
      </svg>
    </motion.div>
  );
}

export function RainyMascot() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return undefined;
    gsap.to(ref.current, { y: -6, duration: 2.5, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }, []);

  return (
    <motion.div ref={ref} whileHover={{ scale: 1.05 }} className="relative">
      <svg viewBox="0 0 120 120" className="h-28 w-28 md:h-36 md:w-36 drop-shadow-lg" aria-hidden="true">
        <ellipse cx="60" cy="55" rx="40" ry="25" fill="#94a3b8" />
        <ellipse cx="40" cy="50" rx="22" ry="18" fill="#cbd5e1" />
        <ellipse cx="80" cy="50" rx="22" ry="18" fill="#cbd5e1" />
        <BlinkingEyes left={{ cx: 48, cy: 48 }} right={{ cx: 72, cy: 48 }} />
        <path d="M 48 62 Q 60 58 72 62" stroke="#475569" strokeWidth="2" fill="none" strokeLinecap="round" />
        {[35, 50, 65, 80].map((x, i) => (
          <motion.line
            key={x}
            x1={x}
            y1="78"
            x2={x - 3}
            y2="95"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
            animate={{ y1: [78, 82], y2: [95, 100], opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

export function StormMascot() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return undefined;
    gsap.to(ref.current, { x: 3, duration: 0.1, repeat: -1, yoyo: true, repeatDelay: 2 });
  }, []);

  return (
    <motion.div ref={ref} whileHover={{ scale: 1.05 }} className="relative">
      <svg viewBox="0 0 120 120" className="h-28 w-28 md:h-36 md:w-36 drop-shadow-lg" aria-hidden="true">
        <ellipse cx="60" cy="50" rx="42" ry="28" fill="#475569" />
        <ellipse cx="38" cy="45" rx="24" ry="20" fill="#64748b" />
        <ellipse cx="82" cy="45" rx="24" ry="20" fill="#64748b" />
        <ellipse cx="38" cy="42" rx="5" ry="6" fill="#ef4444" />
        <ellipse cx="62" cy="42" rx="5" ry="6" fill="#ef4444" />
        <line x1="42" y1="42" x2="58" y2="42" stroke="#1e293b" strokeWidth="2" />
        <path d="M 48 58 Q 60 52 72 58" stroke="#1e293b" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <motion.polygon
          points="55,75 48,90 58,88 52,105 68,85 58,87 65,75"
          fill="#fbbf24"
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3 }}
        />
        {[30, 45, 60, 75, 90].map((x, i) => (
          <motion.line
            key={x}
            x1={x}
            y1="75"
            x2={x - 2}
            y2="92"
            stroke="#38bdf8"
            strokeWidth="2"
            animate={{ opacity: [0, 1, 0], y2: [92, 98] }}
            transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

export function CloudyMascot() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return undefined;
    gsap.to(ref.current, { y: -5, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }, []);

  return (
    <motion.div ref={ref} whileHover={{ scale: 1.05 }} className="relative">
      <svg viewBox="0 0 120 120" className="h-28 w-28 md:h-36 md:w-36 drop-shadow-lg" aria-hidden="true">
        <ellipse cx="60" cy="58" rx="38" ry="24" fill="#94a3b8" />
        <ellipse cx="42" cy="54" rx="20" ry="16" fill="#cbd5e1" />
        <ellipse cx="78" cy="54" rx="20" ry="16" fill="#cbd5e1" />
        <motion.ellipse
          cx="42"
          cy="44"
          rx="8"
          ry="3"
          fill="#64748b"
          animate={{ ry: [3, 0.5, 3] }}
          transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 4 }}
        />
        <motion.ellipse
          cx="68"
          cy="44"
          rx="8"
          ry="3"
          fill="#64748b"
          animate={{ ry: [3, 0.5, 3] }}
          transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 4 }}
        />
        <text x="38" y="48" fontSize="6" fill="#64748b">z</text>
        <text x="72" y="46" fontSize="5" fill="#64748b">z</text>
        <path d="M 50 66 Q 60 70 70 66" stroke="#64748b" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    </motion.div>
  );
}

export function NightMascot() {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current) return undefined;
    gsap.to(ref.current, { rotation: 5, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }, []);

  return (
    <motion.div ref={ref} whileHover={{ scale: 1.05 }} className="relative">
      <svg viewBox="0 0 120 120" className="h-28 w-28 md:h-36 md:w-36 drop-shadow-lg" aria-hidden="true">
        <motion.path
          d="M 75 25 A 35 35 0 1 1 45 85 A 28 28 0 1 0 75 25"
          fill="#fde68a"
          stroke="#fbbf24"
          strokeWidth="2"
          animate={{ rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          style={{ transformOrigin: '60px 55px' }}
        />
        <BlinkingEyes left={{ cx: 52, cy: 52 }} right={{ cx: 68, cy: 52 }} />
        <motion.circle cx="70" cy="40" r="3" fill="#1e293b" opacity="0.3" />
        <path d="M 48 58 Q 60 65 72 58" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round" />
        {[20, 90, 30, 100].map((pos, i) => (
          <motion.circle
            key={i}
            cx={i % 2 === 0 ? pos : pos + 10}
            cy={i < 2 ? 20 : 100}
            r="1.5"
            fill="white"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </svg>
    </motion.div>
  );
}

const MASCOTS = {
  sunny: SunnyMascot,
  rainy: RainyMascot,
  storm: StormMascot,
  cloudy: CloudyMascot,
  night: NightMascot,
};

export function WeatherMascot({ type = 'cloudy' }) {
  const Mascot = MASCOTS[type] ?? CloudyMascot;
  return (
    <div role="img" aria-label={`${type} weather mascot`}>
      <Mascot />
    </div>
  );
}
