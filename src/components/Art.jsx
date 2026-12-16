import { useId } from 'react';

/* Flat, warm illustration system. Every scene is self-contained SVG so the app
   works offline and at any density. */

const C = {
  ink: '#241f52',
  ink2: '#3b3373',
  gold: '#e2b063',
  goldDeep: '#c98f3c',
  terra: '#c26a48',
  sage: '#5b8a6a',
  plum: '#7a5aa0',
  cream: '#fdf6e7',
  sky: '#cfe4ee',
  skyWarm: '#f6e6c8',
  grass: '#cfe0c2',
  grassDeep: '#b3cda6',
  skin: ['#f0c9a4', '#d9a077', '#a86f4c', '#7d5136'],
  robe: ['#4b3f96', '#c26a48', '#5b8a6a', '#7a5aa0', '#c98f3c', '#3f7f96'],
};

const Person = ({ x, y, s = 1, robe = C.robe[0], skin = C.skin[0], hair = '#3a2a20', veil, halo, arms = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {halo && <ellipse cx="0" cy="-45" rx="15" ry="15" fill="none" stroke={C.gold} strokeWidth="2.6" opacity="0.95" />}
    <path d="M-15 2 Q-15 -32 0 -32 Q15 -32 15 2 Z" fill={robe} />
    {arms && (
      <>
        <path d="M-14 -22 Q-24 -12 -21 2" stroke={robe} strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M14 -22 Q24 -12 21 2" stroke={robe} strokeWidth="7" strokeLinecap="round" fill="none" />
        <circle cx="-21" cy="3" r="3.4" fill={skin} />
        <circle cx="21" cy="3" r="3.4" fill={skin} />
      </>
    )}
    <circle cx="0" cy="-43" r="10" fill={skin} />
    {veil ? (
      <path d="M-12 -44 Q-12 -57 0 -57 Q12 -57 12 -44 Q12 -32 7 -28 L-7 -28 Q-12 -32 -12 -44 Z" fill={veil} />
    ) : (
      <path d="M-10 -45 Q-10 -55 0 -55 Q10 -55 10 -45 Q4 -51 0 -50 Q-4 -51 -10 -45 Z" fill={hair} />
    )}
  </g>
);

const Sun = ({ x = 262, y = 40, r = 22 }) => (
  <g>
    {[...Array(8)].map((_, i) => (
      <line key={i} x1={x} y1={y} x2={x} y2={y - r - 10} stroke={C.gold} strokeWidth="2.4" strokeLinecap="round"
        transform={`rotate(${i * 45} ${x} ${y})`} opacity="0.65" />
    ))}
    <circle cx={x} cy={y} r={r} fill={C.gold} />
    <circle cx={x} cy={y} r={r * 0.62} fill="#f0cd8d" />
  </g>
);

const Star = ({ x = 250, y = 34, r = 16 }) => (
  <path d={`M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.3} L${x + r} ${y - r * 0.22} L${x + r * 0.42} ${y + r * 0.22} L${x + r * 0.6} ${y + r} L${x} ${y + r * 0.5} L${x - r * 0.6} ${y + r} L${x - r * 0.42} ${y + r * 0.22} L${x - r} ${y - r * 0.22} L${x - r * 0.28} ${y - r * 0.3} Z`} fill={C.gold} />
);

const Hills = () => (
  <g>
    <path d="M0 150 Q60 116 122 148 Q170 172 214 146 Q268 116 320 146 L320 200 L0 200 Z" fill={C.grass} />
    <path d="M0 170 Q70 150 140 172 Q220 196 320 168 L320 200 L0 200 Z" fill={C.grassDeep} />
  </g>
);

const Tree = ({ x = 60, y = 150, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-4" y="-40" width="8" height="42" rx="3" fill="#8a6242" />
    <circle cx="0" cy="-58" r="24" fill={C.sage} />
    <circle cx="-17" cy="-45" r="16" fill="#6c9a78" />
    <circle cx="17" cy="-45" r="16" fill="#6c9a78" />
    <circle cx="-6" cy="-62" r="4" fill={C.terra} />
    <circle cx="10" cy="-52" r="4" fill={C.terra} />
  </g>
);

const Dove = ({ x = 232, y = 62, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20 6 Q-8 -10 12 -6 Q24 -3 26 6 Q14 12 0 10 Q-12 10 -20 6 Z" fill={C.cream} />
    <path d="M2 -2 Q10 -22 26 -18 Q16 -8 14 2 Z" fill="#f3e4c6" />
    <path d="M-20 6 Q-32 0 -34 -8 Q-24 -6 -18 0 Z" fill={C.cream} />
    <circle cx="22" cy="3" r="1.7" fill={C.ink} />
    <path d="M26 5 L33 7 L26 9 Z" fill={C.goldDeep} />
  </g>
);

const Flame = ({ x, y, s = 1, color = '#e0873c' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 Q-9 -10 0 -24 Q4 -14 9 -10 Q13 -2 0 0 Z" fill={color} />
    <path d="M0 -2 Q-4 -9 0 -15 Q3 -8 5 -6 Q6 -2 0 -2 Z" fill="#f6cf7e" />
  </g>
);

const Cross = ({ x = 160, y = 100, s = 1, color = C.goldDeep }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-3.5" y="-42" width="7" height="84" rx="2" fill={color} />
    <rect x="-20" y="-24" width="40" height="7" rx="2" fill={color} />
  </g>
);

const Chalice = ({ x = 160, y = 130, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="0" cy="-34" r="9" fill={C.cream} />
    <path d="M-19 -28 Q0 -8 19 -28 Z" fill={C.gold} />
    <path d="M-19 -28 L19 -28" stroke={C.goldDeep} strokeWidth="3" strokeLinecap="round" />
    <rect x="-3" y="-10" width="6" height="20" fill={C.goldDeep} />
    <path d="M-14 14 Q0 8 14 14 Q0 22 -14 14 Z" fill={C.gold} />
  </g>
);

const OpenBook = ({ x = 160, y = 120, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 8 Q-20 -4 0 2 Q20 -4 40 8 L40 -14 Q20 -22 0 -14 Q-20 -22 -40 -14 Z" fill={C.cream} />
    <path d="M-40 8 Q-20 -2 0 4 Q20 -2 40 8 L40 12 Q20 4 0 10 Q-20 4 -40 12 Z" fill="#e9dcc2" />
    <path d="M0 2 L0 10" stroke="#d3c3a4" strokeWidth="2" />
  </g>
);

const Rosary = ({ x = 160, y = 110, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[...Array(10)].map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return <circle key={i} cx={Math.cos(a) * 26} cy={Math.sin(a) * 22} r="4" fill={C.gold} />;
    })}
    <rect x="-1.5" y="22" width="3" height="26" fill={C.goldDeep} />
    <rect x="-8" y="32" width="16" height="3" rx="1" fill={C.goldDeep} />
    <circle cx="0" cy="52" r="4" fill={C.gold} />
  </g>
);

const Candle = ({ x = 60, y = 150, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-7" y="-34" width="14" height="34" rx="4" fill={C.cream} />
    <rect x="-7" y="-34" width="14" height="6" rx="3" fill="#f0dfc0" />
    <rect x="-1" y="-40" width="2" height="7" fill="#5b4a3a" />
    <ellipse cx="0" cy="-46" rx="5" ry="8" fill="#f6c96a" />
    <ellipse cx="0" cy="-44" rx="2.6" ry="4.5" fill="#fff3cf" />
  </g>
);

const Heart = ({ x = 160, y = 90, s = 1, color = C.terra }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 18 C-22 2 -24 -12 -14 -18 C-6 -22 0 -15 0 -9 C0 -15 6 -22 14 -18 C24 -12 22 2 0 18 Z" fill={color} />
);

const Halo = ({ x, y, r = 15, color = C.gold }) => <ellipse cx={x} cy={y} rx={r} ry={r} fill="none" stroke={color} strokeWidth="2.6" opacity="0.95" />;

function Scene({ children, id, sky = [C.sky, C.skyWarm], night = false, fit = 'xMidYMax slice' }) {
  return (
    <svg viewBox="0 0 320 200" preserveAspectRatio={fit} xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true" style={{ display: 'block', width: '100%', height: '100%' }}>
      <defs>
        <linearGradient id={`sk-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={night ? '#241f52' : sky[0]} />
          <stop offset="100%" stopColor={night ? '#3c3270' : sky[1]} />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#sk-${id})`} />
      {children}
    </svg>
  );
}

const scenes = {
  creation: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#bfe0ef', '#eef6e4']}>
      <Sun />
      <Hills />
      <Tree x={46} y={168} s={1.15} />
      <Tree x={286} y={176} s={0.8} />
      <g stroke="#8fb6c9" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.85">
        <path d="M120 64 q7 -7 14 0 q7 -7 14 0" />
        <path d="M158 46 q6 -6 12 0 q6 -6 12 0" />
      </g>
      <Dove x={198} y={86} s={0.85} />
      <g fill={C.terra}>
        <circle cx="96" cy="176" r="4" />
        <circle cx="106" cy="182" r="3.4" />
        <circle cx="86" cy="184" r="3.4" />
      </g>
      <g stroke={C.sage} strokeWidth="2" strokeLinecap="round">
        <line x1="96" y1="180" x2="96" y2="190" />
        <line x1="106" y1="186" x2="106" y2="193" />
      </g>
      <circle cx="248" cy="168" r="5" fill={C.gold} />
      <circle cx="260" cy="178" r="4" fill="#e8a06c" />
    </Scene>
  ),

  child: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#e9dff6', '#fdf1da']} night>
      <Star x={70} y={42} r={13} />
      <Star x={250} y={54} r={10} />
      <Star x={110} y={92} r={7} />
      <Star x={224} y={96} r={6} />
      <circle cx="160" cy="112" r="62" fill="rgba(233,196,131,0.18)" />
      <Person x={160} y={176} s={1.55} robe={C.robe[0]} skin={C.skin[1]} />
      <path d="M160 20 l6 12 13 2 -9 10 2 13 -12 -6 -12 6 2 -13 -9 -10 13 -2 Z" fill={C.gold} />
      <path d="M0 186 Q160 168 320 186 L320 200 L0 200 Z" fill="#3c3270" opacity="0.55" />
    </Scene>
  ),

  nativity: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#2b2560', '#4a3a7d']} night>
      <Star x={160} y={40} r={18} />
      <g opacity="0.8" fill="#fdf3dc">
        <circle cx="60" cy="40" r="2" /><circle cx="92" cy="24" r="1.6" /><circle cx="250" cy="30" r="2" />
        <circle cx="280" cy="62" r="1.6" /><circle cx="42" cy="72" r="1.6" />
      </g>
      <path d="M96 168 L160 104 L224 168 Z" fill="#6b4a33" />
      <path d="M110 168 L160 116 L210 168 Z" fill="#8a6242" />
      <rect x="104" y="166" width="112" height="6" fill="#5a3d2b" />
      <Person x={126} y={168} s={1.05} robe={C.robe[5]} skin={C.skin[0]} veil="#7fb0c4" />
      <Person x={196} y={168} s={1.05} robe={C.robe[1]} skin={C.skin[2]} />
      <rect x="146" y="158" width="30" height="12" rx="4" fill="#a9784f" />
      <circle cx="161" cy="153" r="7" fill="#f6e3c4" />
      <path d="M150 168 Q161 160 172 168 Z" fill="#f3d9a6" />
      <path d="M0 176 Q160 166 320 176 L320 200 L0 200 Z" fill="#5b4a7d" opacity="0.55" />
    </Scene>
  ),

  baptism: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#cfe4ee', '#eef6e4']}>
      <Sun x={262} y={38} r={18} />
      <path d="M0 138 Q80 122 160 138 Q240 154 320 136 L320 200 L0 200 Z" fill="#a9cde0" />
      <path d="M0 158 Q80 146 160 158 Q240 170 320 156 L320 200 L0 200 Z" fill="#8fbcd4" />
      <g stroke="#cfe6f1" strokeWidth="2.4" strokeLinecap="round" opacity="0.9">
        <path d="M50 170 q10 -6 20 0" /><path d="M96 182 q10 -6 20 0" /><path d="M220 172 q10 -6 20 0" />
      </g>
      <Dove x={160} y={66} s={1.15} />
      <g transform="translate(160 128)">
        <path d="M-34 -18 Q0 34 34 -18 Q0 -4 -34 -18 Z" fill="#f6ead2" />
        <path d="M-34 -18 Q0 -2 34 -18" stroke="#e2cda6" strokeWidth="2" fill="none" />
      </g>
      <path d="M126 108 q8 12 0 22" stroke="#bfe0ef" strokeWidth="3" strokeLinecap="round" fill="none" />
      <Candle x={52} y={140} s={1.1} />
    </Scene>
  ),

  prayer: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#efe4f4', '#fdf3e2']}>
      <rect x="40" y="34" width="76" height="86" rx="10" fill="#f7e6c4" opacity="0.85" />
      <path d="M78 34 L78 120 M40 77 L116 77" stroke="#dcc59a" strokeWidth="3" />
      <circle cx="78" cy="60" r="16" fill="#f3d9a6" opacity="0.9" />
      <path d="M0 152 Q90 134 180 152 Q250 166 320 150 L320 200 L0 200 Z" fill={C.grass} />
      <Person x={168} y={172} s={1.3} robe={C.robe[3]} skin={C.skin[1]} />
      <Candle x={232} y={172} s={1.25} />
      <Rosary x={112} y={104} s={0.8} />
      <g opacity="0.55" fill={C.gold}>
        <circle cx="216" cy="56" r="3" /><circle cx="248" cy="40" r="2.2" /><circle cx="276" cy="58" r="2.6" />
      </g>
    </Scene>
  ),

  commandments: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#d9d2ea', '#f3e9d6']}>
      <path d="M0 168 L88 86 L176 168 Z" fill="#9a8ab8" opacity="0.6" />
      <path d="M130 172 L230 72 L320 172 Z" fill="#8d7cae" opacity="0.5" />
      <g transform="translate(160 106)">
        <path d="M-42 -44 q22 -10 42 0 q20 -10 42 0 l0 78 q-22 -8 -42 0 q-20 -8 -42 0 Z" fill="#f7efdc" stroke="#d9c8a6" strokeWidth="2" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={-30 + i * 13} y={-26} width="5" height="14" rx="2" fill={C.goldDeep} />
            <rect x={-30 + i * 13} y={-4} width="5" height="14" rx="2" fill={C.goldDeep} />
            <rect x={-30 + i * 13} y={18} width="5" height="10" rx="2" fill={C.goldDeep} />
          </g>
        ))}
      </g>
      <g stroke={C.gold} strokeWidth="2.5" opacity="0.7" strokeLinecap="round">
        <path d="M60 60 l-8 18 l10 -4 l-4 12" fill="none" />
      </g>
      <circle cx="248" cy="48" r="16" fill={C.gold} opacity="0.5" />
    </Scene>
  ),

  sacraments: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#dfe9f5', '#fbf2e2']}>
      <circle cx="160" cy="104" r="76" fill="rgba(255,255,255,0.55)" />
      <g transform="translate(160 104)">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
          return (
            <g key={i}>
              <circle cx={Math.cos(a) * 56} cy={Math.sin(a) * 56} r="17" fill={C.cream} stroke={C.gold} strokeWidth="2" />
              <circle cx={Math.cos(a) * 56} cy={Math.sin(a) * 56} r="5" fill={[C.sage, C.gold, C.terra, C.plum, C.terra, C.gold, C.sage][i]} />
            </g>
          );
        })}
        <Chalice x={0} y={12} s={1.15} />
      </g>
      <Hills />
    </Scene>
  ),

  mass: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#e6d9f2', '#f9edda']}>
      <path d="M96 24 h128 v84 h-128 Z" fill="#cbb7e0" opacity="0.5" />
      <path d="M160 24 v84 M96 66 h128" stroke="#fdf6e7" strokeWidth="4" opacity="0.7" />
      <circle cx="160" cy="46" r="14" fill={C.gold} opacity="0.8" />
      <rect x="62" y="140" width="196" height="14" rx="4" fill="#e8d6b8" />
      <rect x="76" y="154" width="168" height="34" rx="4" fill="#d9c2a0" />
      <Chalice x={160} y={138} s={1.2} />
      <Candle x={108} y={140} s={1} />
      <Candle x={212} y={140} s={1} />
      <g opacity="0.6">
        <path d="M40 100 q10 -10 20 0" stroke={C.gold} strokeWidth="2" fill="none" />
        <path d="M262 96 q10 -10 20 0" stroke={C.gold} strokeWidth="2" fill="none" />
      </g>
    </Scene>
  ),

  mercy: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#f7dcb9', '#fdf3e2']}>
      <Sun x={250} y={44} r={26} />
      <path d="M0 150 Q80 128 160 148 Q240 168 320 144 L320 200 L0 200 Z" fill={C.grass} />
      <path d="M40 178 Q160 152 292 180" stroke="#e6d3ac" strokeWidth="16" fill="none" opacity="0.8" strokeLinecap="round" />
      <Person x={136} y={176} s={1.35} robe={C.robe[1]} skin={C.skin[2]} />
      <Person x={184} y={180} s={1.1} robe={C.robe[4]} skin={C.skin[1]} />
      <path d="M150 146 Q164 132 180 148" stroke={C.robe[1]} strokeWidth="8" fill="none" strokeLinecap="round" />
      <Heart x={244} y={86} s={0.8} />
    </Scene>
  ),

  mary: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#cfe0f2', '#f8edd8']}>
      <g opacity="0.75">
        <Star x={56} y={40} r={8} /><Star x={94} y={70} r={6} /><Star x={264} y={46} r={9} /><Star x={230} y={78} r={6} />
      </g>
      <circle cx="160" cy="112" r="70" fill="rgba(255,255,255,0.45)" />
      <Person x={160} y={186} s={2} robe={C.robe[5]} skin={C.skin[0]} veil="#7fa8d4" halo />
      <g stroke={C.sage} strokeWidth="2.4" fill="none">
        <path d="M46 186 q6 -40 16 -58" /><path d="M46 186 q-8 -30 -4 -48" />
        <path d="M274 186 q-6 -40 -16 -58" /><path d="M274 186 q8 -30 4 -48" />
      </g>
      <g fill={C.cream}>
        <ellipse cx="62" cy="124" rx="5" ry="10" transform="rotate(-20 62 124)" />
        <ellipse cx="270" cy="124" rx="5" ry="10" transform="rotate(20 270 124)" />
      </g>
      <path d="M0 186 Q160 172 320 186 L320 200 L0 200 Z" fill={C.grass} opacity="0.7" />
    </Scene>
  ),

  creed: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#e9e2f6', '#fdf3e1']}>
      <circle cx="160" cy="100" r="66" fill="rgba(255,255,255,0.5)" />
      <OpenBook x={160} y={130} s={1.5} />
      <Cross x={160} y={96} s={0.85} />
      <Flame x={110} y={84} s={1.2} />
      <Flame x={210} y={84} s={1.2} />
      <g opacity="0.6" stroke={C.gold} strokeWidth="2" strokeLinecap="round">
        <line x1="60" y1="60" x2="60" y2="44" /><line x1="260" y1="60" x2="260" y2="44" />
      </g>
      <Hills />
    </Scene>
  ),

  beatitudes: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#f8e2bd', '#fdf5e6']}>
      <Sun x={70} y={44} r={24} />
      <path d="M0 176 L96 92 L170 160 L236 104 L320 176 Z" fill="#9fb9a0" />
      <path d="M0 190 L96 116 L170 176 L236 128 L320 190 Z" fill="#8aa88d" />
      <Person x={104} y={112} s={0.85} robe={C.robe[0]} skin={C.skin[1]} />
      <Person x={132} y={118} s={0.85} robe={C.robe[1]} skin={C.skin[0]} />
      <Person x={236} y={126} s={0.85} robe={C.robe[2]} skin={C.skin[2]} />
      <Dove x={200} y={62} s={0.75} />
    </Scene>
  ),

  pentecost: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#f3d9c4', '#fdf3e4']}>
      <g opacity="0.85">
        <circle cx="160" cy="100" r="78" fill="rgba(255,255,255,0.4)" />
      </g>
      <Dove x={160} y={52} s={1.3} />
      {[64, 160, 256].map((x, i) => (
        <g key={x}>
          <Flame x={x} y={92} s={1.1} color={i === 1 ? '#e0873c' : '#d9773a'} />
          <Person x={x} y={172} s={1.05} robe={C.robe[[0, 2, 3][i]]} skin={C.skin[[1, 0, 2][i]]} />
        </g>
      ))}
      <path d="M0 180 Q160 166 320 180 L320 200 L0 200 Z" fill={C.grass} />
    </Scene>
  ),

  conscience: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#dfe7f7', '#fdf2df']}>
      <circle cx="160" cy="104" r="74" fill="rgba(255,255,255,0.5)" />
      <Heart x={160} y={108} s={2.4} color="#d98676" />
      <g stroke={C.gold} strokeWidth="2.6" strokeLinecap="round" opacity="0.9">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line key={a} x1={160 + Math.cos((a * Math.PI) / 180) * 44} y1={108 + Math.sin((a * Math.PI) / 180) * 40}
            x2={160 + Math.cos((a * Math.PI) / 180) * 58} y2={108 + Math.sin((a * Math.PI) / 180) * 54} />
        ))}
      </g>
      <path d="M160 86 v26 l16 10" stroke="#fff8ec" strokeWidth="4" fill="none" strokeLinecap="round" />
      <Hills />
    </Scene>
  ),

  saints: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#e7ddf4', '#fdf3e3']}>
      <circle cx="160" cy="98" r="82" fill="rgba(255,255,255,0.4)" />
      {[
        { x: 70, s: 0.95, r: C.robe[1], k: C.skin[2] },
        { x: 124, s: 1.05, r: C.robe[0], k: C.skin[0] },
        { x: 196, s: 1.05, r: C.robe[2], k: C.skin[1] },
        { x: 250, s: 0.95, r: C.robe[3], k: C.skin[3] },
      ].map((p) => (
        <Person key={p.x} x={p.x} y={176} s={p.s} robe={p.r} skin={p.k} halo />
      ))}
      <g opacity="0.7">
        <Star x={44} y={44} r={8} /><Star x={282} y={52} r={7} />
      </g>
      <path d="M0 182 Q160 170 320 182 L320 200 L0 200 Z" fill={C.grass} />
    </Scene>
  ),

  family: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#f6e3c6', '#fdf5e8']}>
      <rect x="36" y="34" width="80" height="70" rx="8" fill="#fdf6e7" stroke="#e3cda6" strokeWidth="3" />
      <path d="M76 34 v70 M36 69 h80" stroke="#e3cda6" strokeWidth="3" />
      <circle cx="76" cy="56" r="9" fill={C.gold} opacity="0.6" />
      <rect x="216" y="52" width="14" height="26" rx="4" fill={C.cream} />
      <ellipse cx="223" cy="46" rx="7" ry="10" fill="#f6c96a" opacity="0.9" />
      <rect x="86" y="150" width="148" height="10" rx="4" fill="#c9a37a" />
      <rect x="100" y="160" width="10" height="26" fill="#b08a63" />
      <rect x="210" y="160" width="10" height="26" fill="#b08a63" />
      <Person x={120} y={152} s={1} robe={C.robe[2]} skin={C.skin[1]} />
      <Person x={160} y={150} s={1.1} robe={C.robe[1]} skin={C.skin[0]} veil="#d9a077" />
      <Person x={200} y={154} s={0.8} robe={C.robe[4]} skin={C.skin[2]} />
      <circle cx="160" cy="142" r="9" fill={C.cream} stroke={C.gold} strokeWidth="2" />
      <path d="M0 178 Q160 168 320 178 L320 200 L0 200 Z" fill={C.grass} opacity="0.8" />
    </Scene>
  ),

  truth: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#d8e4f2', '#fdf2e0']}>
      <circle cx="160" cy="100" r="72" fill="rgba(255,255,255,0.45)" />
      <g transform="translate(160 104)">
        <path d="M-30 -36 h60 v70 h-60 Z" fill={C.cream} stroke={C.goldDeep} strokeWidth="2.5" />
        <path d="M-30 -36 h60 v10 h-60 Z" fill={C.gold} />
        <path d="M-14 -20 h28 M-14 -8 h28 M-14 4 h18" stroke="#c9b28c" strokeWidth="3" strokeLinecap="round" />
        <path d="M-8 34 v-8 h16 v8" fill={C.goldDeep} />
        <g opacity="0.5" stroke={C.gold} strokeWidth="2.4" strokeLinecap="round">
          <line x1="0" y1="-36" x2="0" y2="-52" /><line x1="-18" y1="-44" x2="-26" y2="-56" /><line x1="18" y1="-44" x2="26" y2="-56" />
        </g>
      </g>
      <Hills />
    </Scene>
  ),

  poor: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#f6dfc4', '#fdf4e6']}>
      <Sun x={64} y={44} r={20} />
      <path d="M0 152 Q90 136 180 152 Q250 164 320 150 L320 200 L0 200 Z" fill={C.grass} />
      <g transform="translate(160 130)">
        <path d="M-52 22 Q-40 -6 -6 -2 Q0 14 -18 24 Z" fill="#e8b78e" />
        <path d="M52 22 Q40 -6 6 -2 Q0 14 18 24 Z" fill="#d9a077" />
        <circle cx="0" cy="-4" r="16" fill="#f0c9a4" />
        <path d="M-16 -6 Q0 -22 16 -6 Q0 2 -16 -6 Z" fill="#f6e3c4" />
      </g>
      <Heart x={160} y={84} s={0.85} />
      <g fill={C.gold} opacity="0.85">
        <circle cx="96" cy="96" r="3" /><circle cx="228" cy="90" r="2.4" /><circle cx="246" cy="110" r="2" />
      </g>
    </Scene>
  ),

  eucharist: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#f2e2c4', '#fdf6e9']}>
      <circle cx="160" cy="104" r="80" fill="rgba(255,255,255,0.55)" />
      <g transform="translate(160 112)">
        <circle cx="0" cy="0" r="30" fill="none" stroke={C.gold} strokeWidth="4" />
        <circle cx="0" cy="0" r="21" fill={C.cream} stroke={C.goldDeep} strokeWidth="2" />
        <Cross x={0} y={0} s={0.4} />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => (
          <line key={a} x1={Math.cos((a * Math.PI) / 180) * 36} y1={Math.sin((a * Math.PI) / 180) * 36}
            x2={Math.cos((a * Math.PI) / 180) * 52} y2={Math.sin((a * Math.PI) / 180) * 52}
            stroke={C.gold} strokeWidth="3" strokeLinecap="round" opacity="0.65" />
        ))}
        <path d="M-4 30 h8 v16 h-8 Z" fill={C.goldDeep} />
        <path d="M-24 56 q24 -12 48 0 q-24 12 -48 0" fill={C.gold} />
      </g>
      <Hills />
    </Scene>
  ),

  call: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#e3ddf2', '#fdf3e1']}>
      <path d="M0 176 Q70 150 150 176 Q240 200 320 168 L320 200 L0 200 Z" fill={C.grass} />
      <path d="M96 200 Q150 150 186 116" stroke="#eadcbb" strokeWidth="26" fill="none" strokeLinecap="round" />
      <g transform="translate(206 74)">
        <rect x="-26" y="-34" width="52" height="70" rx="6" fill={C.cream} stroke="#d9c8a6" strokeWidth="2.5" />
        <path d="M-10 -34 v70" stroke="#d9c8a6" strokeWidth="2" />
        <circle cx="6" cy="4" r="3" fill={C.goldDeep} />
        <path d="M-26 -34 Q0 -66 26 -34 Z" fill={C.gold} opacity="0.75" />
      </g>
      <g fill="#d9c8a6">
        <ellipse cx="128" cy="176" rx="6" ry="3.4" /><ellipse cx="148" cy="158" rx="6" ry="3.4" />
        <ellipse cx="166" cy="140" rx="6" ry="3.4" />
      </g>
      <Sun x={58} y={46} r={20} />
      <Person x={80} y={178} s={1.15} robe={C.robe[0]} skin={C.skin[1]} />
    </Scene>
  ),

  garden: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#d9ecdf', '#fdf3e2']}>
      <Sun x={64} y={42} r={18} />
      <path d="M0 170 Q80 152 160 168 Q240 184 320 164 L320 200 L0 200 Z" fill={C.grass} />
      <g stroke={C.sage} strokeWidth="2.4" fill="none" opacity="0.9">
        <path d="M40 176 q-4 -34 6 -50" /><path d="M280 178 q4 -34 -6 -50" />
      </g>
      <g fill={C.cream}>
        <circle cx="46" cy="126" r="6" /><circle cx="58" cy="136" r="5" /><circle cx="274" cy="128" r="6" /><circle cx="262" cy="138" r="5" />
      </g>
      <g transform="translate(160 118)">
        <path d="M-44 52 h88 M-44 52 v-40 M44 52 v-40" stroke="#c9a37a" strokeWidth="6" strokeLinecap="round" />
        <path d="M-14 52 v-34 h28 v34" fill="none" stroke="#b08a63" strokeWidth="5" />
        <path d="M0 6 v-22 M-8 -6 h16" stroke={C.goldDeep} strokeWidth="4" strokeLinecap="round" />
        <Heart x={0} y={40} s={0.6} color={C.terra} />
      </g>
      <Dove x={236} y={58} s={0.7} />
    </Scene>
  ),

  unity: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#e6ddf4', '#fdf4e4']}>
      <circle cx="160" cy="104" r="74" fill="rgba(255,255,255,0.45)" />
      <Cross x={160} y={96} s={0.7} />
      {[
        { x: 74, y: 160, r: C.robe[0], k: C.skin[1] },
        { x: 124, y: 176, r: C.robe[1], k: C.skin[0] },
        { x: 196, y: 176, r: C.robe[2], k: C.skin[2] },
        { x: 246, y: 160, r: C.robe[3], k: C.skin[3] },
      ].map((p) => (
        <Person key={p.x} x={p.x} y={p.y} s={1} robe={p.r} skin={p.k} />
      ))}
      <path d="M96 152 Q160 136 224 152" stroke={C.gold} strokeWidth="3" fill="none" opacity="0.7" strokeDasharray="6 6" />
      <path d="M0 186 Q160 172 320 186 L320 200 L0 200 Z" fill={C.grass} />
    </Scene>
  ),

  serve: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#dde9f2', '#fdf3e3']}>
      <circle cx="160" cy="104" r="72" fill="rgba(255,255,255,0.5)" />
      <g transform="translate(160 122)">
        <ellipse cx="0" cy="26" rx="46" ry="14" fill="#b9d3de" />
        <path d="M-46 12 q46 -26 92 0 q-46 20 -92 0 Z" fill="#cfe3ec" stroke="#a9c6d3" strokeWidth="2" />
        <path d="M-30 14 q30 -14 60 0" stroke="#e9f2f6" strokeWidth="3" fill="none" />
        <path d="M-14 -4 q10 -22 30 -30" stroke={C.cream} strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M-6 6 q-6 14 4 22" stroke="#f0c9a4" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M30 22 q14 -2 20 -10" stroke="#e8b78e" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
      <path d="M0 182 Q160 168 320 182 L320 200 L0 200 Z" fill={C.grass} />
    </Scene>
  ),

  history: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#e4dfef', '#fdf3e2']}>
      <Sun x={60} y={40} r={16} />
      <path d="M0 172 Q80 158 160 170 Q240 182 320 166 L320 200 L0 200 Z" fill={C.grass} />
      <g transform="translate(160 96)">
        <path d="M-46 76 v-56 q0 -10 10 -10 h72 q10 0 10 10 v56 Z" fill="#e8d6b8" />
        <path d="M-52 76 h104 v8 h-104 Z" fill="#d9c2a0" />
        <path d="M-10 76 v-26 q0 -14 10 -14 q10 0 10 14 v26 Z" fill="#b08a63" />
        <path d="M0 10 v-26 M-10 -8 h20" stroke={C.goldDeep} strokeWidth="4" strokeLinecap="round" />
        <circle cx="0" cy="4" r="12" fill="#cbb7e0" opacity="0.8" />
        <circle cx="0" cy="4" r="5" fill={C.gold} opacity="0.8" />
        <path d="M-34 26 h14 v20 h-14 Z M20 26 h14 v20 h-14 Z" fill="#cbb7e0" opacity="0.6" />
      </g>
      <path d="M60 152 q100 -14 200 0" stroke="#c9b28c" strokeWidth="2" strokeDasharray="4 6" fill="none" opacity="0.7" />
    </Scene>
  ),

  liturgy: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#e9e3f2', '#fdf4e4']}>
      <circle cx="160" cy="104" r="76" fill="rgba(255,255,255,0.5)" />
      <g transform="translate(160 104)">
        {[
          { c: '#6a4b96', a: 0, d: 70 },
          { c: '#d8bd7d', a: 70, d: 52 },
          { c: '#4f7d5c', a: 122, d: 140 },
          { c: '#b03a33', a: 262, d: 40 },
        ].map((s, i) => (
          <path key={i} d={describeArc(0, 0, 54, s.a, s.a + s.d)} fill="none" stroke={s.c} strokeWidth="13" strokeLinecap="butt" />
        ))}
        <circle cx="0" cy="0" r="34" fill={C.cream} stroke={C.gold} strokeWidth="2" />
        <Cross x={0} y={0} s={0.42} />
      </g>
      <Hills />
    </Scene>
  ),

  creationcare: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#cfe4ee', '#eef6e4']}>
      <Sun x={256} y={40} r={18} />
      <path d="M0 164 Q80 148 160 162 Q240 176 320 158 L320 200 L0 200 Z" fill={C.grass} />
      <g transform="translate(160 104)">
        <circle cx="0" cy="0" r="34" fill="#8fbcd4" />
        <path d="M-28 -8 q14 -10 28 -2 q16 8 28 0" stroke="#5b8a6a" strokeWidth="4" fill="none" opacity="0.8" />
        <path d="M-16 10 q12 8 30 2" stroke="#5b8a6a" strokeWidth="4" fill="none" opacity="0.6" />
        <path d="M-44 26 Q-28 -8 0 -8 Q22 -8 40 26 Q16 40 -6 34 Q-30 34 -44 26 Z" fill="#e8b78e" opacity="0.95" />
        <path d="M20 -14 q10 -20 28 -18 q0 20 -22 26 Z" fill={C.sage} />
        <path d="M22 -6 q16 -4 26 6" stroke={C.sage} strokeWidth="3" fill="none" />
      </g>
    </Scene>
  ),

  mission: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#cfe4ee', '#fdf3e2']}>
      <Sun x={64} y={42} r={18} />
      <g transform="translate(186 100)">
        <circle cx="0" cy="0" r="42" fill="#a9cde0" />
        <path d="M-30 -18 q18 8 34 2 q16 -6 26 6" stroke="#7fb08f" strokeWidth="9" fill="none" opacity="0.8" />
        <path d="M-34 8 q20 10 36 2 q14 -8 30 4" stroke="#7fb08f" strokeWidth="8" fill="none" opacity="0.7" />
        <path d="M-8 -40 v-12 M-18 -48 h20" stroke={C.goldDeep} strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M0 158 Q60 146 120 158 Q200 174 320 152 L320 200 L0 200 Z" fill="#a9cde0" opacity="0.7" />
      <path d="M28 162 q24 -14 48 0 l-8 12 h-32 Z" fill="#f6e3c4" />
      <path d="M52 140 v22" stroke="#8a6242" strokeWidth="3" />
      <path d="M52 140 q18 6 24 16 q-16 4 -24 -4 Z" fill={C.cream} />
    </Scene>
  ),

  jumuiya: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#efe2cf', '#fdf5e7']}>
      <circle cx="160" cy="100" r="76" fill="rgba(255,255,255,0.5)" />
      <circle cx="160" cy="104" r="52" fill="none" stroke={C.gold} strokeWidth="2.4" strokeDasharray="7 7" opacity="0.6" />
      <Candle x={160} y={116} s={1.15} />
      <OpenBook x={160} y={140} s={0.9} />
      {[
        { x: 80, y: 158, r: C.robe[1], k: C.skin[1] },
        { x: 122, y: 176, r: C.robe[0], k: C.skin[0] },
        { x: 198, y: 176, r: C.robe[2], k: C.skin[2] },
        { x: 240, y: 158, r: C.robe[3], k: C.skin[3] },
      ].map((p) => (
        <Person key={p.x} x={p.x} y={p.y} s={0.95} robe={p.r} skin={p.k} />
      ))}
      <path d="M0 188 Q160 174 320 188 L320 200 L0 200 Z" fill={C.grass} />
    </Scene>
  ),

  cma: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#dfe6f2', '#fdf3e2']}>
      <circle cx="160" cy="96" r="76" fill="rgba(255,255,255,0.45)" />
      <Cross x={160} y={86} s={0.62} />
      {[
        { x: 86, s: 1.1, r: C.robe[0], k: C.skin[2] },
        { x: 160, s: 1.25, r: C.robe[5], k: C.skin[1] },
        { x: 234, s: 1.1, r: C.robe[2], k: C.skin[3] },
      ].map((p) => (
        <Person key={p.x} x={p.x} y={182} s={p.s} robe={p.r} skin={p.k} />
      ))}
      <path d="M0 186 Q160 172 320 186 L320 200 L0 200 Z" fill={C.grass} />
    </Scene>
  ),

  cwa: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#f6e2e6', '#fdf4e6']}>
      <circle cx="160" cy="96" r="76" fill="rgba(255,255,255,0.5)" />
      <Rosary x={160} y={66} s={0.65} />
      {[
        { x: 86, s: 1.1, r: C.robe[3], k: C.skin[1], v: '#c98f9f' },
        { x: 160, s: 1.25, r: C.robe[1], k: C.skin[0], v: '#7fa8d4' },
        { x: 234, s: 1.1, r: C.robe[2], k: C.skin[2], v: '#e2b063' },
      ].map((p) => (
        <Person key={p.x} x={p.x} y={182} s={p.s} robe={p.r} skin={p.k} veil={p.v} />
      ))}
      <path d="M0 186 Q160 172 320 186 L320 200 L0 200 Z" fill={C.grass} />
    </Scene>
  ),

  calendar: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#e9e1f2', '#fdf4e4']}>
      <g transform="translate(160 104)">
        <rect x="-58" y="-46" width="116" height="96" rx="12" fill={C.cream} stroke="#d9c8a6" strokeWidth="2.5" />
        <rect x="-58" y="-46" width="116" height="24" rx="12" fill={C.gold} opacity="0.85" />
        <g fill="#cbb7e0">
          {[...Array(12)].map((_, i) => (
            <rect key={i} x={-44 + (i % 4) * 24} y={-10 + Math.floor(i / 4) * 22} width="16" height="14" rx="4"
              fill={['#6a4b96', '#4f7d5c', '#d8bd7d', '#b03a33'][i % 4]} opacity="0.75" />
          ))}
        </g>
      </g>
      <Hills />
    </Scene>
  ),

  trophy: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#f6e2bd', '#fdf5e7']}>
      <circle cx="160" cy="100" r="72" fill="rgba(255,255,255,0.5)" />
      <g transform="translate(160 108)">
        <path d="M-30 -36 h60 v18 q0 26 -30 34 q-30 -8 -30 -34 Z" fill={C.gold} />
        <path d="M-30 -30 q-18 0 -18 12 q0 12 18 12" stroke={C.goldDeep} strokeWidth="5" fill="none" />
        <path d="M30 -30 q18 0 18 12 q0 12 -18 12" stroke={C.goldDeep} strokeWidth="5" fill="none" />
        <rect x="-6" y="16" width="12" height="14" fill={C.goldDeep} />
        <rect x="-20" y="30" width="40" height="8" rx="3" fill={C.gold} />
        <path d="M0 -28 l4 9 10 1 -7 7 2 10 -9 -5 -9 5 2 -10 -7 -7 10 -1 Z" fill="#fdf6e7" />
      </g>
      <g fill={C.gold} opacity="0.8">
        <circle cx="72" cy="60" r="3" /><circle cx="250" cy="66" r="2.6" /><circle cx="236" cy="40" r="2" />
      </g>
      <path d="M0 182 Q160 170 320 182 L320 200 L0 200 Z" fill={C.grass} />
    </Scene>
  ),

  church: (id, fit) => (
    <Scene id={id} fit={fit} sky={['#cfe4ee', '#fdf3e2']}>
      <Sun x={60} y={44} r={20} />
      <path d="M0 166 Q80 152 160 164 Q240 176 320 160 L320 200 L0 200 Z" fill={C.grass} />
      <g transform="translate(160 104)">
        <path d="M-46 62 v-44 q0 -8 8 -8 h76 q8 0 8 8 v44 Z" fill="#e8d6b8" />
        <path d="M-54 62 h108 v8 h-108 Z" fill="#d9c2a0" />
        <path d="M-48 14 L0 -18 L48 14 Z" fill={C.terra} />
        <path d="M0 -18 v-22 M-10 -32 h20" stroke={C.goldDeep} strokeWidth="4" strokeLinecap="round" />
        <path d="M-12 62 v-20 q0 -12 12 -12 q12 0 12 12 v20 Z" fill="#b08a63" />
        <circle cx="0" cy="24" r="8" fill="#cbb7e0" opacity="0.85" />
        <circle cx="0" cy="24" r="3.2" fill={C.gold} />
        <path d="M-36 34 h13 v14 h-13 Z M23 34 h13 v14 h-13 Z" fill="#cbb7e0" opacity="0.6" />
      </g>
    </Scene>
  ),
};

function polarToCartesian(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
}

function describeArc(cx, cy, r, startAngle, endAngle) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

export default function Art({ name = 'church', className = '', style, fit }) {
  const id = useId().replace(/[:]/g, '');
  const draw = scenes[name] || scenes.church;
  return (
    <div className={className} style={{ display: 'block', height: '100%', lineHeight: 0, ...style }}>
      {draw(id, fit)}
    </div>
  );
}

export { C as ArtColors };
