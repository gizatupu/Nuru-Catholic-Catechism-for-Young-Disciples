import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Art from '../components/Art';
import Ink from '../components/Ink';
import Icon from '../components/Icons';
import { ProgressRing, SectionHead } from '../components/UI';
import { useStore } from '../lib/store';
import { ALL_LESSONS, DAILY_POOL, LEVELS } from '../data/levels';
import { liturgicalYearLetter, seasonInfo, YEARS } from '../data/calendar';
import { STORIES } from '../data/stories';

const DAY_MS = 86400000;

const HERO_ART = { advent: 'prayer', christmas: 'nativity', ordinary: 'church', lent: 'commandments', triduum: 'cross', easter: 'eucharist' };

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Habari ya asubuhi';
  if (h < 17) return 'Habari ya mchana';
  return 'Habari ya jioni';
}

export default function Home() {
  const store = useStore();
  const { name, xp, rank, streak, completedLessons, daily, markDaily, todayKey, savedVerses, toggleSavedVerse, levelId } = store;

  const yearLetter = liturgicalYearLetter();
  const season = seasonInfo();
  const year = YEARS[yearLetter];

  const nextLesson = useMemo(() => {
    const inLevel = LEVELS.find((l) => l.id === (levelId || 1));
    const candidate = inLevel?.lessons.find((l) => !completedLessons[l.id]);
    if (candidate) return { ...candidate, levelId: inLevel.id, levelName: inLevel.name };
    return ALL_LESSONS.find((l) => !completedLessons[l.id]) || ALL_LESSONS[0];
  }, [completedLessons, levelId]);

  const seasonSunday = useMemo(() => {
    const list = year.sundays.filter((s) => s.season === season.key);
    return list[0] || year.sundays[0];
  }, [year, season.key]);

  const dayIndex = Math.floor(Date.now() / DAY_MS);
  const dailyQ = DAILY_POOL[dayIndex % DAILY_POOL.length];
  const dailyDone = !!daily[todayKey()];
  const [dailyPick, setDailyPick] = useState(null);
  const [dailyAnswered, setDailyAnswered] = useState(false);

  const storyOfDay = STORIES[dayIndex % STORIES.length];

  const votd = useMemo(() => {
    const pool = ALL_LESSONS.flatMap((l) => l.verses);
    return pool[dayIndex % pool.length];
  }, [dayIndex]);
  const votdSaved = savedVerses.some((v) => v.ref === votd.ref);

  function answerDaily(i) {
    if (dailyAnswered) return;
    setDailyPick(i);
    setDailyAnswered(true);
    const correct = i === dailyQ.answer ? 1 : 0;
    if (!dailyDone) markDaily(correct, 1);
  }

  const totalLessons = ALL_LESSONS.length;
  const doneCount = Object.keys(completedLessons).length;
  const nextLevel = LEVELS.find((l) => l.id === (nextLesson.levelId || 1)) || LEVELS[0];
  const pct = doneCount / totalLessons;

  return (
    <div className="screen">
      <section className="hero">
        <div className="eyebrow">{greeting()}</div>
        <h1>{name ? name : 'Friend'}.</h1>
        <p style={{ maxWidth: 300 }}>
          {rank.note} You are a <strong style={{ color: '#f3d49a' }}>{rank.name}</strong> · {xp} XP
        </p>
        <div className="row wrap" style={{ gap: 8, marginTop: 14 }}>
          <span className="pill dark"><span className="dot" style={{ background: '#f3d49a' }} /> {season.name}</span>
          <span className="pill dark">Year {yearLetter} · {year.gospel}</span>
        </div>
        <div className="row" style={{ marginTop: 18, gap: 10 }}>
          <Link to={`/lesson/${nextLesson.id}`} className="btn btn-gold btn-sm">
            <Icon name="play" size={14} fill="currentColor" strokeWidth={0} />
            {doneCount === 0 ? 'Start first lesson' : 'Continue'}
          </Link>
          <Link to="/calendar" className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.22)', color: '#f8f1e3' }}>
            <Icon name="calendar" size={14} /> Calendar
          </Link>
        </div>
        <div className="hero-art">
          <Art name={HERO_ART[season.key] || 'church'} />
        </div>
      </section>

      <div className="grid-3" style={{ marginTop: 14 }}>
        <div className="card" style={{ padding: '12px 12px', textAlign: 'center' }}>
          <div style={{ color: 'var(--terra)', display: 'grid', placeItems: 'center' }}>
            <Icon name="flame" size={20} strokeWidth={1.8} />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginTop: 4 }}>{streak}</div>
          <div className="tiny muted">day streak</div>
        </div>
        <div className="card" style={{ padding: '12px 12px', textAlign: 'center' }}>
          <div style={{ color: 'var(--sage)', display: 'grid', placeItems: 'center' }}>
            <Icon name="checkCircle" size={20} strokeWidth={1.8} />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginTop: 4 }}>{doneCount}/{totalLessons}</div>
          <div className="tiny muted">lessons</div>
        </div>
        <div className="card" style={{ padding: '12px 12px', textAlign: 'center' }}>
          <div style={{ color: 'var(--gold)', display: 'grid', placeItems: 'center' }}>
            <Icon name="trophy" size={20} strokeWidth={1.8} />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, marginTop: 4 }}>{store.badges.length}</div>
          <div className="tiny muted">badges</div>
        </div>
      </div>

      <SectionHead eyebrow="Keep going" title="Your next lesson" action={<Link to="/learn" className="link-more">All levels →</Link>} />
      <Link to={`/lesson/${nextLesson.id}`} className="card" style={{ display: 'block', padding: 0, overflow: 'hidden' }}>
        <div style={{ display: 'flex', gap: 0, alignItems: 'stretch' }}>
          <div style={{ width: 108, flex: 'none', background: 'var(--paper-2)' }}>
            <Art name={nextLesson.art} />
          </div>
          <div style={{ padding: '14px 15px', flex: 1, minWidth: 0 }}>
            <div className="eyebrow">{nextLevel.name} · {nextLesson.minutes} min</div>
            <h3 style={{ fontSize: 17, marginTop: 3, lineHeight: 1.2 }}>{nextLesson.title}</h3>
            <p className="small muted" style={{ marginTop: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{nextLesson.bigIdea}</p>
            <div className="row" style={{ gap: 6, marginTop: 9 }}>
              <span className="pill gold"><Icon name="star" size={11} strokeWidth={2.4} /> +50 XP</span>
              <span className="pill"><Icon name="bookOpen" size={11} strokeWidth={2.2} /> {nextLesson.verses.length} verses</span>
            </div>
          </div>
        </div>
      </Link>

      <SectionHead eyebrow="Daily challenge" title="One question, every day" sub="Answer today’s question to keep your streak alive." />
      <div className="card">
        <div className="row between" style={{ marginBottom: 10 }}>
          <span className="pill sage"><Icon name="spark" size={11} strokeWidth={2.4} /> +20 XP</span>
          {dailyDone && <span className="pill"><Icon name="check" size={11} strokeWidth={2.6} /> Done today</span>}
        </div>
        <p className="body-text" style={{ fontWeight: 600, color: 'var(--ink)' }}>{dailyQ.q}</p>
        <div style={{ marginTop: 10 }}>
          {dailyQ.options.map((opt, i) => {
            let cls = 'opt';
            if (dailyAnswered) {
              if (i === dailyQ.answer) cls += ' correct';
              else if (i === dailyPick) cls += ' wrong';
              else cls += ' dim';
            }
            return (
              <button key={i} className={cls} onClick={() => answerDaily(i)} disabled={dailyAnswered || dailyDone}>
                <span className="key">{['A', 'B', 'C', 'D'][i]}</span>
                <span className="grow">{opt}</span>
              </button>
            );
          })}
        </div>
        {dailyAnswered && (
          <div className={`quiz-why${dailyPick === dailyQ.answer ? '' : ' bad'}`}>{dailyQ.why}</div>
        )}
        {!dailyAnswered && dailyDone && (
          <p className="tiny muted" style={{ marginTop: 8 }}>You have already completed today’s challenge. Come back tomorrow.</p>
        )}
      </div>

      <SectionHead
        eyebrow="Bible stories"
        title="A story for today"
        action={<Link to="/stories" className="link-more">All {STORIES.length} →</Link>}
      />
      <Link to={`/stories/${storyOfDay.id}`} className="card story-home-card">
        <div className="story-home-art">
          <Ink name={storyOfDay.art} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="eyebrow">{storyOfDay.collectionLabel} · {storyOfDay.ref}</div>
          <h3 style={{ fontSize: 17, marginTop: 3, lineHeight: 1.2 }}>{storyOfDay.title}</h3>
          <p className="small muted" style={{ marginTop: 5, lineHeight: 1.45 }}>{storyOfDay.summary}</p>
          <span className="pill gold" style={{ marginTop: 9 }}>
            <Icon name="spark" size={11} strokeWidth={2.4} /> Read · +12 XP
          </span>
        </div>
      </Link>

      <SectionHead eyebrow={`Year ${yearLetter}`} title="Today in the Church" action={<Link to="/calendar" className="link-more">Full calendar →</Link>} />
      <Link to="/calendar" className="card" style={{ display: 'block' }}>
        <div className="row between">
          <div className="row" style={{ gap: 9 }}>
            <span style={{ width: 12, height: 12, borderRadius: 4, background: season.hex }} />
            <div>
              <h3 style={{ fontSize: 17 }}>{season.name}</h3>
              <p className="tiny muted">{season.when}</p>
            </div>
          </div>
          <span className="pill" style={{ textTransform: 'capitalize' }}>{season.colour}</span>
        </div>
        <p className="small" style={{ marginTop: 10, color: 'var(--ink-2)', lineHeight: 1.55 }}>{season.idea}</p>
        <div className="divider" style={{ margin: '12px 0' }} />
        <div className="eyebrow" style={{ color: 'var(--indigo-3)' }}>Season focus · {seasonSunday.name}</div>
        <p className="small" style={{ marginTop: 4, fontWeight: 700 }}>{seasonSunday.ref}</p>
        <p className="small muted" style={{ marginTop: 3 }}>{seasonSunday.theme}</p>
      </Link>

      <SectionHead eyebrow="Scripture" title="Verse for today" action={<Link to="/prayers" className="link-more">Prayers →</Link>} />
      <div className="verse">
        <q>{votd.text}</q>
        <cite>{votd.ref}</cite>
        <button className="btn btn-sm btn-ghost" style={{ marginTop: 10, padding: '6px 11px', fontSize: 11 }} onClick={() => toggleSavedVerse(votd)}>
          <Icon name="bookmark" size={13} strokeWidth={2} /> {votdSaved ? 'Saved' : 'Save verse'}
        </button>
      </div>

      <SectionHead eyebrow="Six levels" title="Where you are walking" action={<Link to="/learn" className="link-more">Open →</Link>} />
      <div className="grid-2">
        {LEVELS.slice(0, 4).map((lvl) => {
          const done = lvl.lessons.filter((l) => completedLessons[l.id]).length;
          return (
            <Link key={lvl.id} to={`/learn/${lvl.id}`} className="card" style={{ padding: 12 }}>
              <div style={{ borderRadius: 12, overflow: 'hidden', background: 'var(--paper-2)' }}>
                <Art name={lvl.art} />
              </div>
              <div className="eyebrow" style={{ marginTop: 9 }}>Level {lvl.id} · {lvl.ages}</div>
              <h3 style={{ fontSize: 15, marginTop: 2, lineHeight: 1.2 }}>{lvl.name}</h3>
              <div className="bar thin" style={{ marginTop: 8 }}>
                <i style={{ width: `${(done / lvl.lessons.length) * 100}%` }} />
              </div>
              <p className="tiny muted" style={{ marginTop: 5 }}>{done} of {lvl.lessons.length} lessons</p>
            </Link>
          );
        })}
      </div>

      <div className="card dark" style={{ marginTop: 18 }}>
        <div className="row between">
          <div style={{ maxWidth: 250 }}>
            <div className="eyebrow" style={{ color: '#e9c483' }}>Community</div>
            <h3 style={{ fontSize: 20, marginTop: 4 }}>Walk with your jumuiya</h3>
            <p className="small" style={{ color: 'rgba(248,241,227,0.75)', marginTop: 6 }}>
              Small Christian communities, CMA and CWA — and the works of mercy you can do this week.
            </p>
          </div>
          <ProgressRing value={pct} size={62} label={`${Math.round(pct * 100)}%`} sub="walked" track="rgba(255,255,255,0.16)" color="#e9c483" />
        </div>
        <Link to="/community" className="btn btn-gold btn-sm" style={{ marginTop: 14 }}>
          <Icon name="people" size={15} /> Open community
        </Link>
      </div>

      <p className="tiny muted" style={{ textAlign: 'center', marginTop: 22, lineHeight: 1.6 }}>
        “Let the word of Christ dwell in you richly.” — Colossians 3:16
      </p>
    </div>
  );
}
