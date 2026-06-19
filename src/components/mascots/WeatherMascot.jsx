import { motion, AnimatePresence } from 'framer-motion';

const EMOTIONS = {
  sunny: {
    label: 'radiantly happy',
    bodyLight: '#FFFDE7',
    bodyMid: '#FDE047',
    bodyDark: '#D97706',
    cheek: '#FB923C',
    glow: 'rgba(251, 191, 36, 0.55)',
    iris: '#0369A1',
  },
  rainy: {
    label: 'a little gloomy',
    bodyLight: '#F1F5F9',
    bodyMid: '#94A3B8',
    bodyDark: '#64748B',
    cheek: '#64748B',
    glow: 'rgba(56, 189, 248, 0.35)',
    iris: '#475569',
  },
  storm: {
    label: 'startled',
    bodyLight: '#CBD5E1',
    bodyMid: '#64748B',
    bodyDark: '#334155',
    cheek: '#475569',
    glow: 'rgba(148, 163, 184, 0.4)',
    iris: '#1E293B',
  },
  cloudy: {
    label: 'sleepy',
    bodyLight: '#F8FAFC',
    bodyMid: '#CBD5E1',
    bodyDark: '#94A3B8',
    cheek: '#94A3B8',
    glow: 'rgba(148, 163, 184, 0.3)',
    iris: '#64748B',
  },
  night: {
    label: 'peaceful',
    bodyLight: '#FEF3C7',
    bodyMid: '#FDE68A',
    bodyDark: '#D97706',
    cheek: '#F59E0B',
    glow: 'rgba(253, 224, 71, 0.35)',
    iris: '#92400E',
  },
  snowy: {
    label: 'cozy',
    bodyLight: '#F8FAFC',
    bodyMid: '#E2E8F0',
    bodyDark: '#94A3B8',
    cheek: '#BAE6FD',
    glow: 'rgba(186, 230, 253, 0.45)',
    iris: '#0284C7',
  },
};

const BODY_ANIM = {
  sunny: { y: [0, -10, 0], rotateY: [-8, 8, -8], scale: [1, 1.04, 1] },
  rainy: { y: [0, -4, 0], rotateY: [-3, 3, -3] },
  storm: { x: [0, -4, 4, -3, 3, 0], rotate: [0, -2, 2, -1, 1, 0] },
  cloudy: { y: [0, -3, 0], rotateZ: [-1, 1, -1] },
  night: { y: [0, -5, 0], rotateY: [-5, 5, -5] },
  snowy: { y: [0, -3, 0], x: [-1, 1, -1, 1, 0], rotate: [0, -1, 1, 0] },
};

function Eye({ cx, cy, emotion, type, side }) {
  const sleepy = type === 'cloudy';
  const scared = type === 'storm';
  const happy = type === 'sunny';
  const sad = type === 'rainy';

  return (
    <g>
      <ellipse cx={cx} cy={cy + 1} rx="9" ry={sleepy ? 4 : 9} fill="white" opacity="0.95" />
      <motion.ellipse
        cx={cx}
        cy={cy + (sleepy ? 1 : 2)}
        rx={happy ? 5 : 4.5}
        ry={sleepy ? 2 : scared ? 5 : 4.5}
        fill={emotion.iris}
        animate={sleepy ? {} : { scaleY: [1, 0.08, 1] }}
        transition={{ duration: 0.12, repeat: Infinity, repeatDelay: 3.5 }}
        style={{ transformOrigin: `${cx}px ${cy}px` }}
      />
      {!sleepy && (
        <>
          <circle cx={cx + (side === 'left' ? 1.5 : -1.5)} cy={cy} r="2" fill="#0F172A" />
          <circle cx={cx + (side === 'left' ? 3 : -3)} cy={cy - 2.5} r="1.5" fill="white" opacity="0.9" />
        </>
      )}
      {happy && (
        <motion.path
          d={`M ${cx - 7} ${cy - 12} Q ${cx} ${cy - 17} ${cx + 7} ${cy - 12}`}
          stroke="#92400E"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
        />
      )}
      {sad && (
        <path
          d={`M ${cx - 6} ${cy - 10} Q ${cx} ${cy - 6} ${cx + 6} ${cy - 10}`}
          stroke="#475569"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      )}
      {scared && (
        <ellipse cx={cx} cy={cy - 11} rx="7" ry="3" fill="none" stroke="#1E293B" strokeWidth="1.5" />
      )}
    </g>
  );
}

function Mouth({ type }) {
  const paths = {
    sunny: 'M 44 78 Q 60 96 76 78',
    rainy: 'M 48 82 Q 60 76 72 82',
    storm: 'M 50 80 Q 60 74 70 80',
    cloudy: 'M 52 80 Q 60 84 68 80',
    night: 'M 46 78 Q 60 88 74 78',
    snowy: 'M 47 79 Q 60 87 73 79',
  };

  return (
    <motion.path
      d={paths[type] ?? paths.cloudy}
      stroke="#334155"
      strokeWidth="2.5"
      fill="none"
      strokeLinecap="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 0.4 }}
    />
  );
}

function WeatherEffects({ type }) {
  if (type === 'sunny') {
    return (
      <g>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
          <motion.line
            key={angle}
            x1="60"
            y1="8"
            x2="60"
            y2="0"
            stroke="#FBBF24"
            strokeWidth="2.5"
            strokeLinecap="round"
            transform={`rotate(${angle} 60 60)`}
            animate={{ opacity: [0.4, 1, 0.4], scale: [0.9, 1.1, 0.9] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: angle / 400 }}
          />
        ))}
        <motion.circle
          cx="60"
          cy="60"
          r="48"
          fill="url(#sunGlow)"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </g>
    );
  }

  if (type === 'rainy') {
    return (
      <g>
        {[30, 45, 60, 75, 90].map((x, i) => (
          <motion.line
            key={x}
            x1={x}
            y1="95"
            x2={x - 4}
            y2="112"
            stroke="#38BDF8"
            strokeWidth="2"
            strokeLinecap="round"
            animate={{ y1: [95, 100], y2: [112, 118], opacity: [0.8, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15, ease: 'linear' }}
          />
        ))}
      </g>
    );
  }

  if (type === 'storm') {
    return (
      <g>
        <motion.polygon
          points="58,92 52,104 60,102 54,118 72,100 62,101 68,92"
          fill="#FBBF24"
          animate={{ opacity: [0, 1, 0, 0, 1, 0] }}
          transition={{ duration: 2, repeat: Infinity, times: [0, 0.05, 0.1, 0.5, 0.55, 0.6] }}
        />
        {[25, 55, 85].map((x, i) => (
          <motion.line
            key={x}
            x1={x}
            y1="98"
            x2={x - 3}
            y2="115"
            stroke="#60A5FA"
            strokeWidth="2"
            animate={{ opacity: [0, 1, 0], y2: [115, 122] }}
            transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </g>
    );
  }

  if (type === 'cloudy') {
    return (
      <g opacity="0.7">
        {['M 88 30 Q 94 22 100 30', 'M 95 38 Q 102 30 108 38'].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="#94A3B8"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            animate={{ x: [0, 4, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
        <motion.text
          x="92"
          y="28"
          fontSize="10"
          fill="#64748B"
          fontWeight="bold"
          animate={{ y: [28, 22, 28], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          z
        </motion.text>
        <motion.text
          x="102"
          y="22"
          fontSize="8"
          fill="#64748B"
          animate={{ y: [22, 16, 22], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
        >
          z
        </motion.text>
      </g>
    );
  }

  if (type === 'night') {
    return (
      <g>
        {[
          [18, 18], [95, 22], [105, 85], [15, 95],
        ].map(([x, y], i) => (
          <motion.circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="1.5"
            fill="white"
            animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
        <motion.path
          d="M 88 18 A 14 14 0 1 1 72 32 A 10 10 0 1 0 88 18"
          fill="#FEF3C7"
          opacity="0.8"
          animate={{ rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity }}
          style={{ transformOrigin: '80px 25px' }}
        />
      </g>
    );
  }

  if (type === 'snowy') {
    return (
      <g>
        {[25, 45, 65, 85, 100].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={95}
            r="2.5"
            fill="white"
            animate={{ cy: [95, 115], opacity: [1, 0], cx: [x, x + (i % 2 ? 3 : -3)] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3, ease: 'linear' }}
          />
        ))}
      </g>
    );
  }

  return null;
}

function MascotCharacter({ type }) {
  const emotion = EMOTIONS[type] ?? EMOTIONS.cloudy;
  const anim = BODY_ANIM[type] ?? BODY_ANIM.cloudy;

  return (
    <motion.div
      className="mascot-3d-scene"
      animate={anim}
      transition={{
        duration: type === 'storm' ? 0.4 : type === 'sunny' ? 2.5 : 3.5,
        repeat: Infinity,
        ease: type === 'storm' ? 'easeInOut' : 'easeInOut',
      }}
    >
      <div
        className="mascot-3d-glow"
        style={{ background: `radial-gradient(circle, ${emotion.glow} 0%, transparent 70%)` }}
      />
      <svg
        viewBox="0 0 120 120"
        className="relative h-32 w-32 md:h-40 md:w-40 drop-shadow-2xl"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FDE047" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="bodyGradLeft" cx="30%" cy="25%" r="70%">
            <stop offset="0%" stopColor={emotion.bodyLight} />
            <stop offset="55%" stopColor={emotion.bodyMid} />
            <stop offset="100%" stopColor={emotion.bodyDark} />
          </radialGradient>
          <radialGradient id="bodyGradCenter" cx="35%" cy="28%" r="65%">
            <stop offset="0%" stopColor={emotion.bodyLight} />
            <stop offset="50%" stopColor={emotion.bodyMid} />
            <stop offset="100%" stopColor={emotion.bodyDark} />
          </radialGradient>
          <radialGradient id="bodyGradRight" cx="30%" cy="25%" r="70%">
            <stop offset="0%" stopColor={emotion.bodyLight} />
            <stop offset="55%" stopColor={emotion.bodyMid} />
            <stop offset="100%" stopColor={emotion.bodyDark} />
          </radialGradient>
          <filter id="bodyShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.35" />
          </filter>
          <linearGradient id="groundShadow" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
          </linearGradient>
        </defs>

        <WeatherEffects type={type} />

        <ellipse cx="60" cy="108" rx="32" ry="6" fill="url(#groundShadow)" />

        <g filter="url(#bodyShadow)">
          <circle cx="32" cy="68" r="22" fill="url(#bodyGradLeft)" />
          <circle cx="60" cy="58" r="28" fill="url(#bodyGradCenter)" />
          <circle cx="88" cy="68" r="22" fill="url(#bodyGradRight)" />
          <ellipse cx="42" cy="52" rx="10" ry="6" fill="white" opacity="0.45" />
          <ellipse cx="68" cy="48" rx="12" ry="7" fill="white" opacity="0.35" />
        </g>

        {(type === 'sunny' || type === 'night') && (
          <>
            <ellipse cx="28" cy="72" rx="5" ry="3" fill={emotion.cheek} opacity="0.45" />
            <ellipse cx="92" cy="72" rx="5" ry="3" fill={emotion.cheek} opacity="0.45" />
          </>
        )}

        <Eye cx={44} cy={58} emotion={emotion} type={type} side="left" />
        <Eye cx={76} cy={58} emotion={emotion} type={type} side="right" />
        <Mouth type={type} />

        {type === 'rainy' && (
          <motion.path
            d="M 38 62 Q 40 72 38 78"
            stroke="#38BDF8"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            animate={{ d: ['M 38 62 Q 40 72 38 78', 'M 38 64 Q 40 74 38 80', 'M 38 62 Q 40 72 38 78'] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </svg>
    </motion.div>
  );
}

export function WeatherMascot({ type = 'cloudy' }) {
  const emotion = EMOTIONS[type] ?? EMOTIONS.cloudy;

  return (
    <div role="img" aria-label={`Weather mascot feeling ${emotion.label}`}>
      <AnimatePresence mode="wait">
        <motion.div
          key={type}
          initial={{ opacity: 0, scale: 0.85, rotateY: -20 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          exit={{ opacity: 0, scale: 0.85, rotateY: 20 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 200, damping: 20 }}
        >
          <MascotCharacter type={type} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
