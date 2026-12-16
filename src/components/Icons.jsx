const P = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  book: 'M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5zM20 19H6.5A2.5 2.5 0 0 0 4 21.5',
  calendar: 'M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM4 9h16M8 3v4M16 3v4',
  people: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21v-1a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v1M17 4.5a4 4 0 0 1 0 7.6M18 21v-1a6 6 0 0 0-2-4.5',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21v-1a8 8 0 0 1 16 0v1',
  star: 'M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.8l6.5-.9z',
  flame: 'M12 22c4 0 6-2.6 6-6 0-4.5-4-6-4-10 0 0-3 1.5-3 5 0 1.4.6 2.4 1 3-1.4-.4-2-1.6-2-3-1.5 1.5-4 4-4 7 0 3.4 2 6 6 6z',
  check: 'M4 12.5 9 17.5 20 6.5',
  chevronRight: 'M9 5l7 7-7 7',
  chevronDown: 'M5 9l7 7 7-7',
  chevronLeft: 'M15 5l-7 7 7 7',
  lock: 'M6 11V8a6 6 0 0 1 12 0v3M5 11h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1z',
  play: 'M7 4l13 8-13 8z',
  trophy: 'M8 3h8v5a4 4 0 0 1-8 0zM8 5H5v2a3 3 0 0 0 3 3M16 5h3v2a3 3 0 0 1-3 3M12 12v5M8 21h8M10 17h4',
  heart: 'M12 21s-8-4.8-8-10a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.2-8 10-8 10z',
  cross: 'M12 2v20M6 8h12',
  bookmark: 'M6 3h12v18l-6-4-6 4z',
  hands: 'M7 21v-6l-3-3M17 21v-6l3-3M12 21v-7M9 10V5a1.5 1.5 0 0 1 3 0v4M15 10V5a1.5 1.5 0 0 0-3 0',
  spark: 'M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8zM18 15l.9 2.6 2.6.9-2.6.9L18 22l-.9-2.6-2.6-.9 2.6-.9z',
  foot: 'M8 20c-2 0-3-1.5-3-3.5 0-2 1-3 1-5V6a2.5 2.5 0 0 1 5 0v5c0 1 .5 1.5 1.5 2.5S14 15 14 17c0 2-1 3-3 3zM15 4.5a2 2 0 1 1 4 0c0 1.5-2 2-2 4',
  scroll: 'M6 3h10a2 2 0 0 1 2 2v13a3 3 0 0 0 3 3H8a3 3 0 0 1-3-3V6M5 3a2 2 0 0 0-2 2v1h3',
  up: 'M12 20V5M6 11l6-6 6 6',
  download: 'M12 3v12M7 11l5 5 5-5M4 21h16',
  share: 'M12 3v12M8 7l4-4 4 4M5 13v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16.5 16.5 21 21',
  arrowLeft: 'M19 12H5M11 6l-6 6 6 6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2',
  sun: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',
  close: 'M6 6l12 12M18 6 6 18',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 7.5v.5',
  checkCircle: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l2.8 2.8L16.5 9',
  bookOpen: 'M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z',
  bell: 'M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21a2 2 0 0 0 4 0',
  refresh: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
};

export default function Icon({ name, size = 22, strokeWidth = 1.7, className = '', fill = 'none', style }) {
  const d = P[name] || P.info;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} style={style} fill={fill} stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export const NAV = [
  { to: '/', label: 'Home', icon: 'home' },
  { to: '/learn', label: 'Learn', icon: 'book' },
  { to: '/stories', label: 'Stories', icon: 'bookOpen' },
  { to: '/calendar', label: 'Calendar', icon: 'calendar' },
  { to: '/community', label: 'Community', icon: 'people' },
  { to: '/me', label: 'My Walk', icon: 'user' },
];
