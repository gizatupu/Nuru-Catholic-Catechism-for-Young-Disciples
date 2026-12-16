import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { BADGES } from '../data/badges';

const KEY = 'nuru.state.v1';

const initial = {
  onboarded: false,
  name: '',
  ageBand: null,
  xp: 0,
  streak: 0,
  lastActive: null,
  completedLessons: {},
  quizScores: {},
  badges: [],
  daily: {},
  prayersRead: {},
  storiesRead: {},
  savedVerses: [],
  jumuiyaDone: {},
  settings: { sound: true },
};

export const RANKS = [
  { min: 0, name: 'Seeker', note: 'Every journey begins with a question.' },
  { min: 150, name: 'Learner', note: 'You are listening for God’s voice.' },
  { min: 400, name: 'Disciple', note: 'You follow Jesus more closely each day.' },
  { min: 750, name: 'Witness', note: 'Your life is starting to speak of grace.' },
  { min: 1200, name: 'Apostle', note: 'You are sent to bring others to Christ.' },
  { min: 1800, name: 'Light-bearer', note: 'Nuru — you carry light for others.' },
  { min: 2600, name: 'Teacher of the Faith', note: 'You can explain the hope that is in you.' },
  { min: 3600, name: 'Elder', note: 'Wisdom earned through prayer and service.' },
];

export function rankFor(xp) {
  let idx = 0;
  for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i].min) idx = i;
  const current = RANKS[idx];
  const next = RANKS[idx + 1];
  const span = next ? next.min - current.min : 1;
  const done = next ? xp - current.min : 1;
  return {
    index: idx,
    name: current.name,
    note: current.note,
    next: next ? next.name : null,
    toNext: next ? next.min - xp : 0,
    progress: next ? Math.min(1, done / span) : 1,
  };
}

const todayKey = () => new Date().toISOString().slice(0, 10);
const daysBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...initial };
    return { ...initial, ...JSON.parse(raw) };
  } catch {
    return { ...initial };
  }
}

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(load);
  const [toast, setToast] = useState(null);
  const [celebrate, setCelebrate] = useState(0);
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(state));
  }, [state]);

  const notify = useCallback((message, tone = 'xp') => {
    setToast({ message, tone, id: Date.now() });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const addXp = useCallback((amount, message) => {
    setState((s) => ({ ...s, xp: s.xp + amount }));
    if (message) notify(message);
  }, [notify]);

  // streak bookkeeping on first mount of the day
  useEffect(() => {
    setState((s) => {
      const today = todayKey();
      if (s.lastActive === today) return s;
      const gap = s.lastActive ? daysBetween(s.lastActive, today) : null;
      const streak = gap === 1 ? s.streak + 1 : 1;
      return { ...s, streak, lastActive: today };
    });
  }, []);

  const completeLesson = useCallback((lessonId, xp = 50) => {
    setState((s) => {
      if (s.completedLessons[lessonId]) return s;
      return { ...s, xp: s.xp + xp, completedLessons: { ...s.completedLessons, [lessonId]: Date.now() } };
    });
    notify(`Lesson complete · +${xp} XP`);
    setCelebrate((c) => c + 1);
  }, [notify]);

  const recordQuiz = useCallback((lessonId, correct, total) => {
    setState((s) => {
      const prev = s.quizScores[lessonId];
      const best = prev && prev.correct >= correct ? prev : { correct, total };
      const gained = correct * 8 + (correct === total ? 15 : 0);
      return { ...s, xp: s.xp + gained, quizScores: { ...s.quizScores, [lessonId]: best } };
    });
    if (correct === total) setCelebrate((c) => c + 1);
  }, []);

  const markDaily = useCallback((score, total) => {
    const key = todayKey();
    setState((s) => {
      if (s.daily[key]) return s;
      return { ...s, daily: { ...s.daily, [key]: { score, total } }, xp: s.xp + 20 };
    });
    notify('Daily challenge done · +20 XP');
  }, [notify]);

  const togglePrayer = useCallback((id) => {
    setState((s) => {
      const has = s.prayersRead[id];
      return { ...s, prayersRead: { ...s.prayersRead, [id]: !has }, xp: has ? s.xp : s.xp + 4 };
    });
  }, []);

  const toggleSavedVerse = useCallback((verse) => {
    setState((s) => {
      const exists = s.savedVerses.some((v) => v.ref === verse.ref);
      return {
        ...s,
        savedVerses: exists ? s.savedVerses.filter((v) => v.ref !== verse.ref) : [verse, ...s.savedVerses].slice(0, 60),
      };
    });
  }, []);

  const markStoryRead = useCallback((id) => {
    setState((s) => {
      if (s.storiesRead[id]) return s;
      return { ...s, storiesRead: { ...s.storiesRead, [id]: Date.now() }, xp: s.xp + 12 };
    });
    notify('Story explored · +12 XP');
  }, [notify]);

  const toggleJumuiya = useCallback((id) => {
    setState((s) => ({ ...s, jumuiyaDone: { ...s.jumuiyaDone, [id]: !s.jumuiyaDone[id] } }));
  }, []);

  const setProfile = useCallback((patch) => {
    setState((s) => ({ ...s, ...patch }));
  }, []);

  const reset = useCallback(() => {
    localStorage.removeItem(KEY);
    setState({ ...initial, onboarded: true });
  }, []);

  // badge engine
  useEffect(() => {
    const earned = BADGES.filter((b) => !state.badges.includes(b.id) && b.test(state)).map((b) => b.id);
    if (earned.length) {
      setState((s) => {
        const fresh = earned.filter((id) => !s.badges.includes(id));
        if (!fresh.length) return s;
        return { ...s, badges: [...s.badges, ...fresh], xp: s.xp + fresh.length * 25 };
      });
      const badge = BADGES.find((b) => b.id === earned[0]);
      notify(`Badge unlocked: ${badge.name}`);
      setCelebrate((c) => c + 1);
    }
  }, [state, notify]);

  const completedCount = Object.keys(state.completedLessons).length;
  const value = useMemo(
    () => ({
      ...state,
      rank: rankFor(state.xp),
      completedCount,
      addXp,
      completeLesson,
      recordQuiz,
      markDaily,
      togglePrayer,
      toggleSavedVerse,
      markStoryRead,
      toggleJumuiya,
      setProfile,
      reset,
      notify,
      toast,
      celebrate,
      todayKey,
    }),
    [state, completedCount, addXp, completeLesson, recordQuiz, markDaily, togglePrayer, toggleSavedVerse, markStoryRead, toggleJumuiya, setProfile, reset, notify, toast, celebrate]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
