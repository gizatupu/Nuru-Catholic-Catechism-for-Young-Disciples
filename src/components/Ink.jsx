import React from 'react';

const INK = '#2a2219';
const PAPER = '#fdfaf3';

/* ------------------------------------------------------------------ */
/* Primitives: simple, confident ink lines in the spirit of the        */
/* Vallotton drawings — round heads, no faces, few strokes.            */
/* ------------------------------------------------------------------ */

const Person = ({ x = 0, y = 0, s = 1, flip = false, arms = 'down', r = 6.5, bend = 0, robe = false }) => {
  const arm = {
    down: 'M0 -33 L-8 -21 M0 -33 L8 -21',
    up: 'M0 -33 L-11 -48 M0 -33 L11 -48',
    out: 'M0 -33 H-13 M0 -33 H13',
    pray: 'M0 -33 L-5 -27 M0 -33 L5 -27',
    bless: 'M0 -33 L-9 -24 M0 -33 L12 -46',
    reach: 'M0 -33 H14 M0 -33 L-8 -21',
    carry: 'M-8 -24 H8 M0 -33 L-8 -24 M0 -33 L8 -24',
    hold: 'M0 -33 L9 -25 M0 -33 L-9 -25',
    staff: 'M0 -33 L11 -40 M0 -33 L-8 -21',
  }[arms] || '';

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <circle cx="0" cy="-46" r={r} />
      <path d={`M0 ${-46 + r} q${bend} 12 0 ${28 - r}`} />
      {robe ? <path d="M0 -18 L-10 0 M0 -18 L10 0 M-10 0 H10" /> : <path d="M0 -18 L-7 0 M0 -18 L7 0" />}
      {arm && <path d={arm} />}
    </g>
  );
};

const Ground = ({ y = 170 }) => (
  <path d={`M0 ${y} Q80 ${y - 8} 160 ${y} Q240 ${y + 8} 320 ${y - 4}`} />
);

const Hills = ({ y = 148 }) => (
  <>
    <path d={`M0 ${y + 22} Q56 ${y - 14} 126 ${y + 20}`} />
    <path d={`M150 ${y + 24} Q212 ${y - 10} 320 ${y + 18}`} />
  </>
);

const Sun = ({ x = 262, y = 42, r = 13 }) => (
  <>
    <circle cx={x} cy={y} r={r} />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
      const rad = (a * Math.PI) / 180;
      return (
        <line
          key={a}
          x1={x + Math.cos(rad) * (r + 6)}
          y1={y + Math.sin(rad) * (r + 6)}
          x2={x + Math.cos(rad) * (r + 12)}
          y2={y + Math.sin(rad) * (r + 12)}
        />
      );
    })}
  </>
);

const Moon = ({ x = 262, y = 40, r = 12 }) => (
  <path d={`M${x + r * 0.55} ${y - r} a${r} ${r} 0 1 0 0 ${2 * r} a${r * 0.85} ${r * 0.85} 0 1 1 0 ${-2 * r}`} />
);

const Star = ({ x = 0, y = 0, s = 1 }) => (
  <path
    d={`M${x} ${y - 7 * s} L${x + 2 * s} ${y - 2 * s} L${x + 7 * s} ${y} L${x + 2 * s} ${y + 2 * s} L${x} ${y + 7 * s} L${x - 2 * s} ${y + 2 * s} L${x - 7 * s} ${y} L${x - 2 * s} ${y - 2 * s} Z`}
  />
);

const Cloud = ({ x = 0, y = 0, s = 1 }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M-28 4 q-9 0 -8 -8 q1 -7 9 -7 q1 -9 10 -9 q7 0 9 5 q9 -3 12 4 q3 8 -6 9 Z"
  />
);

const Dove = ({ x = 0, y = 0, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-15 1 q6 -9 16 -7 q7 1 10 6 q-5 6 -13 6 q-9 0 -13 -5 Z" />
    <path d="M-1 -5 q2 -12 13 -13 q-1 9 -7 13" />
    <path d="M11 -1 l6 1 l-6 2" />
    <path d="M-15 1 q-9 0 -11 -7" />
  </g>
);

const Tree = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 V-26" />
    <path d="M0 -26 L-9 -34 M0 -26 L9 -34" />
    <path d="M-18 -36 a11 11 0 0 1 11 -12 a10 10 0 0 1 16 -3 a11 11 0 0 1 11 14" />
    <path d="M-18 -36 q18 9 38 -1" />
  </g>
);

const Palm = ({ x = 0, y = 0, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M0 0 Q-4 -22 -2 -40" />
    <path d="M-2 -40 q-14 -6 -20 2" />
    <path d="M-2 -40 q-12 2 -16 12" />
    <path d="M-2 -40 q14 -6 20 2" />
    <path d="M-2 -40 q12 2 16 12" />
    <path d="M-2 -40 q2 -12 0 -16" />
  </g>
);

const House = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-24 0 V-30 H24 V0" />
    <path d="M-30 -30 L0 -52 L30 -30" />
    <path d="M-7 0 V-18 H7 V0" />
    <path d="M-18 -20 h8 v8 h-8 Z M10 -20 h8 v8 h-8 Z" />
  </g>
);

const Tent = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26 0 L0 -40 L26 0 Z" />
    <path d="M0 -40 V0" />
    <path d="M-8 0 L0 -16 L8 0" />
  </g>
);

const Boat = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-34 -6 q34 16 68 0" />
    <path d="M-34 -6 H34" />
    <path d="M0 -6 V-44" />
    <path d="M0 -42 q22 12 26 30 H0 Z" />
  </g>
);

const Waves = ({ y = 176, w = 320 }) => (
  <>
    <path d={`M0 ${y} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0`} />
    <path d={`M0 ${y + 12} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0`} />
  </>
);

const Cross = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 V-52" />
    <path d="M-16 -36 H16" />
  </g>
);

const Table = ({ x = 0, y = 0, s = 1, w = 74 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M${-w / 2} 0 H${w / 2}`} />
    <path d={`M${-w / 2 + 6} 0 V22 M${w / 2 - 6} 0 V22`} />
  </g>
);

const Cup = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-5 0 h10 l-1 9 q-4 3 -8 0 Z" />
    <path d="M5 2 q5 1 3 5" />
  </g>
);

const Loaf = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10 0 q0 -8 10 -8 q10 0 10 8 Z" />
    <path d="M-4 -5 l3 3 M3 -5 l3 3" />
  </g>
);

const Fish = ({ x = 0, y = 0, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-10 0 q8 -8 16 0 q-8 8 -16 0 Z" />
    <path d="M-10 0 l-6 -5 M-10 0 l-6 5" />
  </g>
);

const Sheep = ({ x = 0, y = 0, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-14 0 q-3 -10 4 -12 q1 -8 9 -8 q8 0 9 8 q7 2 4 12" />
    <path d="M-10 0 V6 M10 0 V6" />
    <path d="M-14 -6 q-8 0 -8 -7 q0 -6 7 -6 q4 0 6 3" />
  </g>
);

const Lion = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="0" cy="-26" r="7" />
    <path d="M-7 -26 a7 7 0 0 1 -3 -8 a8 8 0 0 1 6 -6 a8 8 0 0 1 8 0 a8 8 0 0 1 6 6 a7 7 0 0 1 -3 8" />
    <path d="M-11 -22 q11 7 22 0" />
    <path d="M-16 0 q16 9 32 0" />
    <path d="M-11 0 V7 M11 0 V7" />
    <path d="M16 -4 q10 -6 14 0" />
    <circle cx="-3" cy="-28" r="1.4" />
    <circle cx="3" cy="-28" r="1.4" />
  </g>
);

const Snake = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-26 0 q8 -10 16 0 t16 0 t16 0" />
    <path d="M-26 0 q-6 -2 -8 -8" />
  </g>
);

const Scroll = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 -22 H16 V22 H-16 Z" />
    <path d="M-16 -22 q-6 0 -6 6 q0 4 6 4" />
    <path d="M16 -22 q6 0 6 6 q0 4 -6 4" />
    <path d="M-9 -10 H9 M-9 0 H9 M-9 10 H4" />
  </g>
);

const Tablets = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20 -26 h14 v46 q-7 6 -14 0 Z" />
    <path d="M6 -26 h14 v46 q-7 6 -14 0 Z" />
    <path d="M-16 -14 h6 M-16 -6 h6 M-16 2 h6 M10 -14 h6 M10 -6 h6 M10 2 h6" />
  </g>
);

const Flame = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 q-10 -12 -2 -22 q2 6 6 4 q4 -8 -1 -16 q14 8 13 22 q-1 10 -10 12" />
    <path d="M0 0 q6 -6 3 -12" />
  </g>
);

const Lamp = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-12 0 q6 -8 24 -4 l4 4 q-14 6 -28 0 Z" />
    <path d="M12 -4 l4 -6" />
    <path d="M-4 -6 q0 -8 5 -10 q-1 8 2 10" />
  </g>
);

const Coin = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="0" cy="0" r="8" />
    <path d="M-3 -3 q3 3 0 6" />
  </g>
);

const Pearl = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx="0" cy="0" r="9" />
    <path d="M-4 -3 q2 -3 5 -2" />
  </g>
);

const Seed = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 q-7 -8 0 -14 q7 6 0 14 Z" />
    <path d="M0 0 V8" />
  </g>
);

const Wheat = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 V-34" />
    <path d="M0 -14 q-8 -3 -9 -10 q8 1 9 6 M0 -14 q8 -3 9 -10 q-8 1 -9 6" />
    <path d="M0 -24 q-8 -3 -9 -10 q8 1 9 6 M0 -24 q8 -3 9 -10 q-8 1 -9 6" />
    <path d="M0 -34 q-6 -4 -6 -10 q6 2 6 8 M0 -34 q6 -4 6 -10 q-6 2 -6 8" />
  </g>
);

const Vine = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 V-30" />
    <path d="M0 -22 q-14 -2 -16 -16 q14 2 16 14" />
    <path d="M0 -26 q14 -4 16 -18 q-14 4 -16 16" />
    <path d="M0 -14 q-12 2 -14 12" />
    <circle cx="-4" cy="-24" r="2.5" />
    <circle cx="5" cy="-30" r="2.5" />
  </g>
);

const Basket = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-14 0 h28 l-3 12 h-22 Z" />
    <path d="M-10 -2 q10 -8 20 0" />
    <path d="M-6 4 v6 M0 4 v6 M6 4 v6" />
  </g>
);

const Crown = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-14 0 l2 -14 l8 8 l4 -12 l4 12 l8 -8 l2 14 Z" />
  </g>
);

const Ladder = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-10 0 V-70 M10 0 V-70" />
    <path d="M-10 -12 H10 M-10 -26 H10 M-10 -40 H10 M-10 -54 H10" />
  </g>
);

const Manger = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-16 0 h32 l-4 -12 h-24 Z" />
    <path d="M-12 -12 L-6 -22 M12 -12 L6 -22" />
  </g>
);

const Angel = ({ x = 0, y = 0, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <circle cx="0" cy="-48" r="6.5" />
    <path d="M0 -41 q1 12 0 23" />
    <path d="M0 -33 L-9 -22 M0 -33 L9 -22" />
    <path d="M0 -18 L-9 0 M0 -18 L9 0" />
    <path d="M-2 -36 q-18 -6 -22 6 q14 8 22 2" />
    <path d="M2 -36 q18 -6 22 6 q-14 8 -22 2" />
  </g>
);

const HandOfGod = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-22 -6 q-8 -2 -7 -9 q1 -6 8 -6 q2 -8 10 -7 q9 1 10 9 q7 0 7 7 q0 6 -7 6 Z" />
    <path d="M-8 0 v12 M-2 0 v16 M4 0 v14 M10 -1 v10" />
  </g>
);

const Crowd = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Person x={-34} y={0} s={0.92} arms="down" />
    <Person x={-12} y={4} s={1} arms="out" />
    <Person x={12} y={0} s={0.95} arms="up" flip />
    <Person x={34} y={6} s={0.9} arms="down" />
  </g>
);

const Fire = ({ x = 0, y = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Flame x={-10} y={0} s={1} />
    <Flame x={6} y={0} s={1.3} />
    <Flame x={20} y={0} s={0.9} />
    <path d="M-22 4 h44" />
  </g>
);

const Wall = ({ y = 170 }) => (
  <g>
    <path d={`M40 ${y} V${y - 54} H280 V${y}`} />
    <path d={`M40 ${y - 36} H280 M40 ${y - 18} H280`} />
    <path d={`M70 ${y - 54} V${y - 36} M100 ${y - 36} V${y - 18} M130 ${y - 54} V${y - 36} M160 ${y - 36} V${y - 18} M190 ${y - 54} V${y - 36} M220 ${y - 36} V${y - 18} M250 ${y - 54} V${y - 36}`} />
  </g>
);

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

const SCENES = {
  creation: (
    <>
      <Sun x={262} y={40} />
      <Cloud x={70} y={44} s={1.1} />
      <Dove x={190} y={70} s={0.9} />
      <Hills y={150} />
      <Ground y={172} />
      <Tree x={48} y={172} s={1.05} />
      <Tree x={272} y={174} s={0.95} />
      <Fish x={130} y={186} s={0.9} />
      <Waves y={182} />
    </>
  ),
  garden: (
    <>
      <Sun x={272} y={38} s={0.9} />
      <Ground y={168} />
      <Tree x={58} y={170} s={1.15} />
      <Tree x={252} y={168} s={1.05} />
      <Person x={150} y={170} s={1} arms="reach" />
      <Person x={196} y={170} s={0.95} arms="down" flip />
      <Snake x={252} y={150} s={0.6} />
      <Seed x={110} y={150} s={0.7} />
    </>
  ),
  ark: (
    <>
      <Cloud x={240} y={34} s={1.1} />
      <Cloud x={60} y={28} s={0.85} />
      <Dove x={236} y={74} s={0.9} flip />
      <path d="M96 124 V84 H224 V124" />
      <path d="M88 84 H232" />
      <path d="M150 124 V104 H170 V124" />
      <path d="M110 96 h24 M186 96 h24" />
      <path d="M40 124 q120 42 240 0" />
      <path d="M40 124 H280" />
      <Waves y={166} />
      <Waves y={182} />
    </>
  ),
  rainbow: (
    <>
      <Cloud x={70} y={46} s={1.1} />
      <Cloud x={250} y={54} s={0.9} />
      <path d="M60 96 q100 -86 200 0" />
      <path d="M74 100 q86 -70 172 0" />
      <path d="M88 104 q72 -54 144 0" />
      <Ground y={172} />
      <Person x={120} y={172} s={0.95} arms="up" />
      <Person x={200} y={172} s={0.95} arms="up" flip />
      <Sheep x={272} y={172} s={0.8} />
    </>
  ),
  babel: (
    <>
      <Ground y={174} />
      <path d="M120 174 L140 60 H180 L200 174" />
      <path d="M128 146 H192 M134 118 H186 M140 90 H180" />
      <path d="M150 60 V44 M170 60 V44 M160 44 V34" />
      <Person x={64} y={174} s={0.9} arms="up" />
      <Person x={258} y={174} s={0.9} arms="out" flip />
    </>
  ),
  stars: (
    <>
      <Moon x={262} y={36} r={10} />
      {[[40, 40, 1], [80, 26, 0.8], [120, 48, 0.7], [170, 30, 0.9], [210, 54, 0.7], [60, 76, 0.6], [150, 70, 0.6], [240, 82, 0.6], [30, 96, 0.5], [110, 92, 0.5], [200, 100, 0.5], [280, 60, 0.5]].map(([x, y, s], i) => (
        <Star key={i} x={x} y={y} s={s} />
      ))}
      <Ground y={176} />
      <Person x={140} y={176} s={1.05} arms="up" />
      <Tent x={244} y={176} s={0.85} />
    </>
  ),
  ladder: (
    <>
      <Moon x={40} y={34} r={9} />
      <Ladder x={190} y={120} s={0.95} />
      <Angel x={140} y={92} s={0.75} />
      <Ground y={176} />
      <Person x={70} y={176} s={1} arms="up" />
      <Cloud x={250} y={40} s={0.8} />
    </>
  ),
  coat: (
    <>
      <Ground y={176} />
      <Person x={150} y={176} s={1.15} arms="out" robe />
      <path d="M-6 -16 l-2 14 M0 -16 v14 M6 -16 l2 14" transform="translate(150 176) scale(1.15)" />
      <path d="M136 146 h28" />
      <Person x={60} y={176} s={0.9} arms="up" flip />
      <Person x={244} y={176} s={0.9} arms="down" />
      <Sun x={278} y={40} s={0.8} />
    </>
  ),
  basket: (
    <>
      <Palm x={40} y={172} s={1} />
      <Palm x={286} y={172} s={0.85} flip />
      <Waves y={162} />
      <Waves y={176} />
      <Basket x={160} y={158} s={1.5} />
      <circle cx={160} cy={146} r={5} />
      <path d="M96 150 q-8 -6 -2 -12 M226 150 q8 -6 2 -12" />
    </>
  ),
  bush: (
    <>
      <Ground y={176} />
      <path d="M150 176 q-18 -14 -6 -34 q4 -12 20 -12 q18 0 20 14 q10 18 -4 32" />
      <path d="M150 160 q10 -10 20 -4" />
      <Flame x={150} y={152} s={1.1} />
      <Person x={70} y={176} s={1} arms="bless" />
      <path d="M96 140 q10 -6 20 0" />
    </>
  ),
  sea: (
    <>
      <path d="M52 60 q-22 46 -14 108" />
      <path d="M64 62 q-20 46 -12 106" />
      <path d="M268 60 q22 46 14 108" />
      <path d="M256 62 q20 46 12 106" />
      <path d="M52 96 h14 M60 124 h14 M56 152 h14 M254 96 h14 M246 124 h14 M250 152 h14" />
      <path d="M110 176 H210" />
      <Person x={132} y={176} s={0.9} arms="up" />
      <Person x={168} y={176} s={0.9} arms="down" flip />
      <Person x={196} y={176} s={0.75} arms="up" />
      <path d="M160 40 V16" />
      <Cloud x={160} y={44} s={1.1} />
    </>
  ),
  tablets: (
    <>
      <Ground y={178} />
      <Tablets x={160} y={100} s={1.5} />
      <Flame x={70} y={96} s={0.8} />
      <Flame x={250} y={96} s={0.8} />
      <Person x={44} y={178} s={0.95} arms="up" />
      <Person x={276} y={178} s={0.95} arms="up" flip />
    </>
  ),
  manna: (
    <>
      <Cloud x={100} y={44} s={1} />
      <Cloud x={220} y={38} s={0.9} />
      {[[110, 110, 0.7], [150, 96, 0.8], [190, 112, 0.7], [230, 98, 0.6], [80, 92, 0.6], [250, 118, 0.5]].map(([x, y, s], i) => (
        <circle key={i} cx={x} cy={y} r={4 * s + 2} />
      ))}
      <Ground y={172} />
      <Person x={120} y={172} s={0.95} arms="reach" />
      <Person x={200} y={172} s={0.95} arms="reach" flip />
      <Basket x={272} y={172} s={0.8} />
    </>
  ),
  walls: (
    <>
      <Wall y={176} />
      <Ground y={176} />
      <Person x={30} y={176} s={0.85} arms="up" />
      <Person x={296} y={176} s={0.85} arms="up" flip />
    </>
  ),
  harp: (
    <>
      <Ground y={176} />
      <path d="M126 176 V104 q0 -18 18 -18" />
      <path d="M126 176 L196 122" />
      <path d="M144 152 V176 M158 140 V172 M172 130 V164" />
      <Person x={104} y={176} s={1} arms="hold" />
      <Star x={238} y={52} s={0.9} />
      <Star x={276} y={72} s={0.6} />
      <Star x={212} y={36} s={0.55} />
    </>
  ),
  sling: (
    <>
      <Ground y={178} />
      <Person x={74} y={178} s={1.1} arms="up" />
      <path d="M84 126 q16 -10 30 2" />
      <circle cx={120} cy={124} r={4.5} />
      <path d="M132 112 q10 -6 18 2" />
      <Person x={262} y={178} s={1.5} arms="out" r={8} flip />
      <path d="M288 178 V70" />
      <path d="M282 70 l12 -14 l2 12" />
      <path d="M262 106 q-6 -6 -12 -2" />
    </>
  ),
  temple: (
    <>
      <Ground y={178} />
      <path d="M96 178 V96 H224 V178" />
      <path d="M86 96 L160 56 L234 96" />
      <path d="M112 178 V120 H208 V178" />
      <path d="M150 178 V140 H170 V178" />
      <path d="M160 56 V40" />
      <Person x={52} y={178} s={0.9} arms="up" />
    </>
  ),
  fire: (
    <>
      <Ground y={178} />
      <path d="M120 178 h80" />
      <Fire x={160} y={172} s={1.5} />
      <Person x={60} y={178} s={0.95} arms="up" />
      <Person x={262} y={178} s={0.95} arms="up" flip />
      <Cloud x={200} y={40} s={0.8} />
    </>
  ),
  whale: (
    <>
      <path d="M44 128 q46 -34 106 -32 q56 2 84 30" />
      <path d="M44 128 q46 30 106 28 q56 -2 84 -28" />
      <path d="M234 128 q18 -14 22 -30 q10 22 -6 34" />
      <path d="M60 118 q12 8 24 2" />
      <circle cx="74" cy="110" r="2.4" />
      <path d="M120 96 q4 -14 -2 -22 M132 96 q6 -12 2 -22" />
      <Waves y={168} />
      <Waves y={184} />
    </>
  ),
  lions: (
    <>
      <Ground y={176} />
      <Lion x={90} y={176} s={1.1} />
      <Lion x={232} y={176} s={1} flip />
      <Person x={160} y={176} s={0.95} arms="pray" />
      <Star x={160} y={44} s={0.9} />
    </>
  ),
  furnace: (
    <>
      <Ground y={178} />
      <path d="M110 178 V96 H210 V178" />
      <path d="M110 96 q50 -22 100 0" />
      <Fire x={160} y={172} s={1.1} />
      <Person x={140} y={172} s={0.7} arms="up" r={5} />
      <Person x={164} y={172} s={0.7} arms="up" r={5} />
      <Person x={188} y={172} s={0.7} arms="up" r={5} />
      <Person x={52} y={178} s={0.9} arms="up" />
    </>
  ),
  star: (
    <>
      <Moon x={46} y={40} r={9} />
      <Star x={200} y={40} s={1.6} />
      {[[120, 30, 0.5], [250, 70, 0.6], [90, 70, 0.5], [270, 26, 0.5]].map(([x, y, s], i) => (
        <Star key={i} x={x} y={y} s={s} />
      ))}
      <Ground y={176} />
      <path d="M120 176 L140 120 H180 L200 176" />
      <Person x={70} y={176} s={0.9} arms="up" />
      <Person x={250} y={176} s={0.9} arms="up" flip />
      <Tent x={286} y={176} s={0.6} />
    </>
  ),
  nativity: (
    <>
      <Star x={160} y={34} s={1.2} />
      <Ground y={178} />
      <path d="M104 178 V96 L160 60 L216 96 V178" />
      <path d="M104 96 H216" />
      <Manger x={160} y={166} s={1.1} />
      <circle cx={160} cy={152} r={4} />
      <Person x={118} y={178} s={0.9} arms="pray" />
      <Person x={202} y={178} s={0.9} arms="pray" flip />
      <Sheep x={62} y={178} s={0.75} />
    </>
  ),
  baptism: (
    <>
      <Cloud x={160} y={30} s={0.9} />
      <Dove x={160} y={54} s={0.9} />
      <Waves y={158} />
      <Waves y={176} />
      <Person x={150} y={166} s={1.05} arms="pray" />
      <Person x={228} y={150} s={1} arms="bless" flip />
      <Palm x={40} y={160} s={0.85} />
    </>
  ),
  desert: (
    <>
      <Sun x={262} y={40} s={0.9} />
      <Ground y={176} />
      <path d="M40 176 q20 -20 40 0" />
      <path d="M230 176 q24 -26 46 0" />
      <Person x={150} y={176} s={1} arms="pray" />
      <Scroll x={96} y={120} s={0.6} />
    </>
  ),
  boat: (
    <>
      <Cloud x={70} y={36} s={1} />
      <Boat x={170} y={130} s={1.3} />
      <Waves y={150} />
      <Waves y={168} />
      <Person x={150} y={124} s={0.7} arms="down" r={5} />
      <Person x={186} y={124} s={0.7} arms="up" r={5} flip />
      <Fish x={80} y={176} s={0.8} />
    </>
  ),
  crowd: (
    <>
      <Hills y={130} />
      <Ground y={172} />
      <Crowd x={160} y={172} s={1.1} />
      <Person x={60} y={120} s={0.8} arms="up" />
      <Person x={262} y={120} s={0.8} arms="up" flip />
    </>
  ),
  bread: (
    <>
      <Ground y={176} />
      <Person x={160} y={176} s={1.15} arms="out" />
      <Basket x={96} y={176} s={1.1} />
      <Loaf x={96} y={164} s={0.9} />
      <Fish x={238} y={168} s={1.1} />
      <Crowd x={60} y={110} s={0.55} />
    </>
  ),
  storm: (
    <>
      <Cloud x={90} y={40} s={1.3} />
      <Cloud x={210} y={34} s={1.1} />
      <path d="M100 58 l-6 14 M124 58 l-6 14 M148 58 l-6 14" />
      <Boat x={160} y={140} s={1.2} />
      <Waves y={158} />
      <Waves y={176} />
      <Person x={130} y={134} s={0.7} arms="up" r={5} />
      <Person x={190} y={134} s={0.7} arms="up" r={5} flip />
      <Person x={160} y={104} s={0.7} arms="out" r={5} />
    </>
  ),
  children: (
    <>
      <Ground y={176} />
      <Person x={150} y={176} s={1.15} arms="bless" />
      <Person x={92} y={176} s={0.6} arms="up" r={5} />
      <Person x={112} y={176} s={0.62} arms="out" r={5} flip />
      <Person x={196} y={176} s={0.6} arms="up" r={5} />
      <Person x={216} y={176} s={0.62} arms="out" r={5} flip />
      <Person x={46} y={176} s={0.9} arms="down" />
      <Person x={272} y={176} s={0.9} arms="down" flip />
    </>
  ),
  supper: (
    <>
      <Ground y={178} />
      <Table x={160} y={132} s={1} w={150} />
      <Cup x={132} y={124} s={1.1} />
      <Cup x={190} y={124} s={1.1} />
      <Loaf x={160} y={126} s={1.1} />
      <Person x={96} y={150} s={0.95} arms="hold" />
      <Person x={160} y={146} s={1} arms="hold" />
      <Person x={224} y={150} s={0.95} arms="hold" flip />
    </>
  ),
  cross: (
    <>
      <Cloud x={80} y={36} s={1} />
      <Ground y={180} />
      <Cross x={160} y={180} s={2.2} />
      <Person x={86} y={180} s={0.9} arms="pray" />
      <Person x={234} y={180} s={0.9} arms="pray" flip />
      <Moon x={272} y={36} r={9} />
    </>
  ),
  tomb: (
    <>
      <Sun x={46} y={40} s={0.85} />
      <Ground y={178} />
      <path d="M120 178 V120 q0 -46 40 -46 q40 0 40 46 V178" />
      <path d="M140 178 V146 h40 v32" />
      <circle cx={252} cy={150} r="20" />
      <Angel x={96} y={178} s={0.95} />
      <Person x={196} y={178} s={0.85} arms="up" flip />
    </>
  ),
  emmaus: (
    <>
      <Ground y={178} />
      <path d="M40 178 q40 -8 80 0" />
      <Person x={110} y={178} s={1} arms="down" />
      <Person x={150} y={178} s={1} arms="down" flip />
      <Person x={190} y={178} s={1} arms="bless" flip />
      <House x={272} y={178} s={0.7} />
      <Sun x={52} y={40} s={0.8} />
    </>
  ),
  flame: (
    <>
      <Ground y={178} />
      <Person x={120} y={178} s={1.05} arms="up" />
      <Person x={160} y={178} s={1.05} arms="up" flip />
      <Person x={200} y={178} s={1.05} arms="up" />
      <Flame x={120} y={116} s={0.8} />
      <Flame x={160} y={110} s={0.9} />
      <Flame x={200} y={116} s={0.8} />
      <Dove x={262} y={54} s={0.9} />
    </>
  ),
  road: (
    <>
      <Sun x={268} y={40} s={0.85} />
      <Ground y={176} />
      <path d="M0 176 q80 -16 160 -6 q80 10 160 -4" />
      <Person x={140} y={176} s={1.05} arms="up" />
      <Flame x={200} y={96} s={0.9} />
      <Star x={92} y={60} s={0.8} />
    </>
  ),
  seed: (
    <>
      <Sun x={266} y={40} s={0.85} />
      <Ground y={176} />
      <path d="M0 176 H320" />
      <Person x={60} y={176} s={1} arms="reach" />
      <path d="M76 146 q20 -8 34 4" />
      <Seed x={130} y={170} s={1} />
      <Seed x={160} y={172} s={0.9} />
      <Wheat x={220} y={176} s={1} />
      <Wheat x={244} y={176} s={1.2} />
      <Wheat x={270} y={176} s={0.9} />
    </>
  ),
  sheep: (
    <>
      <Ground y={176} />
      <Hills y={140} />
      <Sheep x={150} y={176} s={1.2} />
      <Sheep x={96} y={176} s={0.85} flip />
      <Sheep x={214} y={176} s={0.9} />
      <Person x={268} y={176} s={1.05} arms="reach" flip />
      <Sun x={54} y={40} s={0.8} />
    </>
  ),
  coin: (
    <>
      <Ground y={178} />
      <Person x={130} y={178} s={1.1} arms="down" bend={-4} />
      <Lamp x={210} y={140} s={1.2} />
      <Coin x={196} y={176} s={1.1} />
      <path d="M96 110 q10 -6 20 0" />
      <House x={262} y={178} s={0.6} />
    </>
  ),
  son: (
    <>
      <Ground y={178} />
      <Tree x={54} y={178} s={0.9} />
      <Person x={132} y={178} s={1} arms="down" />
      <Person x={196} y={178} s={1.15} arms="out" flip />
      <path d="M168 146 q12 -10 26 -2" />
      <House x={278} y={178} s={0.62} />
    </>
  ),
  samaritan: (
    <>
      <Ground y={178} />
      <path d="M0 178 q60 -22 160 -12 q80 8 160 -6" />
      <Person x={120} y={178} s={0.8} arms="down" r={5.5} />
      <Person x={168} y={178} s={1} arms="reach" flip />
      <Person x={244} y={168} s={0.9} arms="down" />
      <path d="M226 178 h44" />
    </>
  ),
  vineyard: (
    <>
      <Sun x={264} y={38} s={0.85} />
      <Ground y={176} />
      <Vine x={70} y={176} s={1.1} />
      <Vine x={130} y={176} s={1.1} />
      <Vine x={190} y={176} s={1.1} />
      <Person x={252} y={176} s={0.95} arms="reach" flip />
    </>
  ),
  talents: (
    <>
      <Ground y={178} />
      <Person x={90} y={178} s={1.05} arms="hold" />
      <Person x={170} y={178} s={1.05} arms="hold" flip />
      <Coin x={126} y={150} s={1} />
      <Coin x={206} y={150} s={1} />
      <Coin x={160} y={136} s={0.8} />
      <Sun x={280} y={40} s={0.75} />
    </>
  ),
  lamp: (
    <>
      <Ground y={176} />
      <Lamp x={160} y={150} s={1.8} />
      <path d="M160 130 q-8 -12 0 -20 q8 8 0 20" />
      <Person x={90} y={176} s={0.95} arms="hold" />
      <Person x={230} y={176} s={0.95} arms="hold" flip />
    </>
  ),
  pearl: (
    <>
      <Ground y={178} />
      <Person x={110} y={178} s={1.05} arms="reach" />
      <Pearl x={168} y={150} s={1.6} />
      <Pearl x={200} y={166} s={1} />
      <House x={276} y={178} s={0.6} />
    </>
  ),
  treasure: (
    <>
      <Ground y={178} />
      <path d="M120 178 q-6 -20 14 -22 h52 q20 2 14 22 Z" />
      <path d="M120 160 h80" />
      <Coin x={150} y={150} s={0.8} />
      <Coin x={170} y={146} s={0.7} />
      <Person x={70} y={178} s={1.05} arms="up" />
      <path d="M96 120 q10 -8 22 0" />
      <Tree x={268} y={178} s={0.85} />
    </>
  ),
  net: (
    <>
      <Waves y={160} />
      <Waves y={178} />
      <path d="M60 60 q60 40 100 60 M80 40 q50 50 90 74" />
      <path d="M60 60 q30 6 40 20 M80 40 q34 8 46 24" />
      <Person x={150} y={140} s={0.8} arms="reach" r={5} />
      <Fish x={100} y={170} s={0.9} />
      <Fish x={210} y={176} s={0.8} flip />
    </>
  ),
  widow: (
    <>
      <Ground y={178} />
      <House x={80} y={178} s={0.75} />
      <Person x={168} y={178} s={1} arms="pray" />
      <Coin x={206} y={176} s={0.9} />
      <Person x={252} y={178} s={1.15} arms="out" flip r={7} />
      <path d="M236 140 h30" />
    </>
  ),
  builder: (
    <>
      <Ground y={178} />
      <path d="M60 178 V110 L96 86 L132 110 V178" />
      <path d="M84 178 V146 h24 v32" />
      <path d="M186 178 L196 128 L206 178" />
      <path d="M186 152 h20" />
      <Cloud x={250} y={40} s={0.9} />
      <path d="M226 56 l-6 14 M250 56 l-6 14" />
      <Person x={160} y={178} s={0.95} arms="down" />
    </>
  ),
  goats: (
    <>
      <Ground y={178} />
      <Sheep x={100} y={178} s={1.1} />
      <Sheep x={150} y={178} s={0.9} flip />
      <Person x={240} y={178} s={1.1} arms="bless" flip />
      <Person x={60} y={178} s={0.9} arms="pray" />
      <Sun x={160} y={40} s={0.8} />
    </>
  ),
  shepherd: (
    <>
      <Hills y={132} />
      <Ground y={176} />
      <Person x={140} y={176} s={1.1} arms="staff" />
      <path d="M151 136 q10 -10 0 -16 q-10 -4 -12 6" />
      <Sheep x={70} y={176} s={0.85} />
      <Sheep x={200} y={176} s={0.8} flip />
      <Sheep x={232} y={176} s={0.75} />
    </>
  ),
  vine: (
    <>
      <Ground y={176} />
      <Vine x={160} y={176} s={2} />
      <Person x={80} y={176} s={0.95} arms="reach" />
      <Person x={240} y={176} s={0.95} arms="reach" flip />
    </>
  ),
  servant: (
    <>
      <Ground y={178} />
      <Person x={110} y={178} s={1.05} arms="pray" />
      <Person x={190} y={178} s={1.15} arms="out" flip r={7} />
      <Coin x={150} y={176} s={0.9} />
      <House x={280} y={178} s={0.55} />
    </>
  ),
  scroll: (
    <>
      <Ground y={178} />
      <Scroll x={160} y={110} s={1.8} />
      <Person x={70} y={178} s={0.95} arms="reach" />
      <Person x={250} y={178} s={0.95} arms="reach" flip />
    </>
  ),
  hand: (
    <>
      <Cloud x={160} y={44} s={1.5} />
      <HandOfGod x={160} y={58} s={1.1} />
      <Ground y={178} />
      <Person x={160} y={178} s={1.05} arms="up" />
      <Person x={92} y={178} s={0.9} arms="up" flip />
      <Person x={228} y={178} s={0.9} arms="up" />
    </>
  ),
  well: (
    <>
      <Ground y={178} />
      <path d="M120 178 V140 h80 v38" />
      <path d="M114 140 H206" />
      <path d="M128 178 q32 -14 64 0" />
      <Person x={72} y={178} s={1} arms="reach" />
      <Palm x={266} y={178} s={0.9} />
    </>
  ),
  crown: (
    <>
      <Ground y={178} />
      <Crown x={160} y={92} s={2.2} />
      <Person x={96} y={178} s={0.95} arms="up" />
      <Person x={224} y={178} s={0.95} arms="up" flip />
      <Sun x={160} y={40} s={0.8} />
    </>
  ),
  angel: (
    <>
      <Ground y={178} />
      <Angel x={200} y={178} s={1.25} />
      <Person x={110} y={178} s={1.05} arms="up" />
      <Star x={60} y={44} s={0.8} />
      <Star x={250} y={60} s={0.6} />
    </>
  ),
  magi: (
    <>
      <Star x={196} y={38} s={1.5} />
      <Moon x={52} y={40} r={9} />
      <Ground y={178} />
      <Person x={96} y={178} s={1.05} arms="hold" />
      <Person x={134} y={178} s={1.05} arms="hold" flip />
      <Person x={172} y={178} s={1.05} arms="hold" />
      <path d="M120 150 h10 v10 h-10 Z M158 148 h10 v10 h-10 Z" />
      <Tent x={272} y={178} s={0.7} />
    </>
  ),
  wedding: (
    <>
      <Ground y={178} />
      <path d="M96 178 v-26 q0 -12 12 -12 h8 q12 0 12 12 v26" />
      <path d="M96 158 h32" />
      <path d="M176 178 v-26 q0 -12 12 -12 h8 q12 0 12 12 v26" />
      <path d="M176 158 h32" />
      <Person x={148} y={178} s={1.05} arms="hold" />
      <Person x={248} y={178} s={1.05} arms="bless" flip />
      <path d="M112 132 q8 -8 16 0" />
    </>
  ),
  walkwater: (
    <>
      <Cloud x={80} y={34} s={1} />
      <Waves y={150} />
      <Waves y={166} />
      <Waves y={182} />
      <Person x={150} y={150} s={1.05} arms="up" />
      <Person x={228} y={150} s={1.05} arms="reach" flip />
      <Boat x={70} y={136} s={0.8} />
    </>
  ),
  lazarus: (
    <>
      <Ground y={178} />
      <path d="M196 178 v-44 q0 -16 16 -16 h24 q16 0 16 16 v44" />
      <path d="M196 150 h56" />
      <Person x={228} y={178} s={0.85} arms="down" />
      <Person x={110} y={178} s={1.05} arms="reach" />
      <Person x={60} y={178} s={0.9} arms="pray" />
    </>
  ),
  palm: (
    <>
      <Ground y={178} />
      <Person x={150} y={178} s={1.1} arms="bless" />
      <path d="M170 160 q6 -10 16 -8" />
      <Palm x={40} y={178} s={0.9} />
      <path d="M96 178 q-6 -8 0 -14 q6 6 0 14" />
      <Person x={230} y={178} s={0.9} arms="up" flip />
      <Person x={266} y={178} s={0.9} arms="up" />
    </>
  ),
  feet: (
    <>
      <Ground y={178} />
      <Person x={150} y={178} s={1.1} arms="hold" />
      <path d="M96 170 q14 -8 28 0 q-14 10 -28 0" />
      <Person x={96} y={150} s={0.9} arms="pray" />
      <path d="M120 150 h24" />
      <Cup x={210} y={166} s={1.1} />
    </>
  ),
  ascension: (
    <>
      <Cloud x={160} y={44} s={1.5} />
      <HandOfGod x={160} y={54} s={0.8} />
      <Ground y={178} />
      <Person x={160} y={140} s={1.1} arms="up" />
      <Person x={92} y={178} s={0.95} arms="up" flip />
      <Person x={228} y={178} s={0.95} arms="up" />
    </>
  ),
  thomas: (
    <>
      <Ground y={178} />
      <Person x={140} y={178} s={1.1} arms="out" />
      <Person x={196} y={178} s={1} arms="reach" flip />
      <path d="M170 148 q10 -6 18 0" />
      <Person x={76} y={178} s={0.9} arms="pray" />
    </>
  ),
  zacc: (
    <>
      <Ground y={178} />
      <Tree x={140} y={178} s={1.4} />
      <Person x={140} y={112} s={0.8} arms="hold" r={5} />
      <Person x={58} y={178} s={1.05} arms="bless" />
      <Person x={236} y={178} s={0.9} arms="up" flip />
    </>
  ),
  potter: (
    <>
      <Ground y={178} />
      <path d="M120 178 v-14 h44 v14" />
      <path d="M132 164 q0 -22 10 -22 q10 0 10 22" />
      <Person x={96} y={178} s={0.95} arms="hold" />
      <path d="M190 178 v-40 q0 -10 10 -10 h18 q10 0 10 10 v40" />
      <path d="M190 156 h38" />
    </>
  ),
  bones: (
    <>
      <Ground y={178} />
      {[[70, 170], [104, 174], [138, 170], [172, 174], [206, 170], [240, 174]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x} ${y} v-18`} />
          <path d={`M${x - 7} ${y - 16} h14`} />
          <circle cx={x} cy={y - 24} r={3} />
        </g>
      ))}
      <Person x={286} y={178} s={1.05} arms="bless" flip />
      <Cloud x={160} y={40} s={1} />
    </>
  ),
  cave: (
    <>
      <Ground y={178} />
      <path d="M60 178 q0 -70 70 -70 q70 0 70 70" />
      <path d="M96 178 v-40 q0 -20 24 -20 q24 0 24 20 v40" />
      <Person x={228} y={178} s={1} arms="up" />
      <Person x={40} y={178} s={0.9} arms="down" />
      <Flame x={272} y={140} s={0.8} />
    </>
  ),
  shipwreck: (
    <>
      <Cloud x={90} y={30} s={1.1} />
      <Waves y={140} />
      <Waves y={158} />
      <Waves y={176} />
      <path d="M60 130 q50 -22 96 0 q-46 20 -96 0 Z" />
      <path d="M108 130 V96" />
      <Person x={150} y={130} s={0.85} arms="up" r={5} />
      <Person x={60} y={130} s={0.85} arms="up" r={5} flip />
    </>
  ),

};

export default function Ink({ name = 'scroll', className = '', style, fit = 'xMidYMid meet' }) {
  const scene = SCENES[name] || SCENES.scroll;
  return (
    <div className={className} style={{ background: PAPER, ...style }}>
      <svg
        viewBox="0 0 320 200"
        preserveAspectRatio={fit}
        role="img"
        aria-hidden="true"
        style={{ display: 'block', width: '100%', height: '100%' }}
      >
        <g fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          {scene}
        </g>
      </svg>
    </div>
  );
}

export const INK_NAMES = Object.keys(SCENES);
