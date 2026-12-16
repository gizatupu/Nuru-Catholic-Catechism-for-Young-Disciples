import { Link } from 'react-router-dom';
import Art from '../components/Art';
import Icon from '../components/Icons';
import { ProgressRing, SectionHead } from '../components/UI';
import { useStore } from '../lib/store';
import { LEVELS } from '../data/levels';

export default function Learn() {
  const { completedLessons, quizScores, levelId } = useStore();

  return (
    <div className="screen">
      <div className="eyebrow">Catechism path</div>
      <h1 style={{ fontSize: 32, margin: '4px 0 6px' }}>Six levels, one faith</h1>
      <p className="lead">
        Each level has five lessons. Every lesson gives you a story, the teaching of the Church, Scripture, real life application,
        questions and a quiz.
      </p>

      <div className="callout" style={{ marginTop: 16 }}>
        <strong>How it works:</strong> finish the story and the teaching, answer the questions, then take the quiz. Complete all five
        lessons of a level to unlock its badge.
      </div>

      <SectionHead eyebrow="Ages 8–18" title="Your levels" sub="Start where you are. You can explore any level." />

      <div className="stack">
        {LEVELS.map((lvl) => {
          const done = lvl.lessons.filter((l) => completedLessons[l.id]).length;
          const pct = done / lvl.lessons.length;
          const isCurrent = lvl.id === levelId;
          return (
            <Link key={lvl.id} to={`/learn/${lvl.id}`} className="level-card">
              <div className="level-art">
                <Art name={lvl.art} />
              </div>
              <div className="grow">
                <div className="row" style={{ gap: 7 }}>
                  <span className="eyebrow">Level {lvl.id}</span>
                  <span className="tiny muted">· {lvl.ages}</span>
                  {isCurrent && <span className="pill gold" style={{ padding: '2px 8px', fontSize: 9.5 }}>You</span>}
                </div>
                <h3 style={{ marginTop: 2 }}>{lvl.name}</h3>
                <p className="meta" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {done === lvl.lessons.length ? (
                    <>
                      <Icon name="checkCircle" size={13} strokeWidth={2.2} /> Completed
                    </>
                  ) : (
                    `${done} of ${lvl.lessons.length} lessons`
                  )}
                </p>
              </div>
              <ProgressRing value={pct} size={46} stroke={5} label={`${Math.round(pct * 100)}`} sub="" />
            </Link>
          );
        })}
      </div>

      <SectionHead eyebrow="Also inside" title="Beyond the lessons" />
      <div className="grid-2">
        <Link to="/calendar" className="card" style={{ padding: 14 }}>
          <div style={{ color: 'var(--terra)' }}><Icon name="calendar" size={22} /></div>
          <h3 style={{ fontSize: 16, marginTop: 8 }}>The Church’s year</h3>
          <p className="tiny muted" style={{ marginTop: 3 }}>Years A, B and C, with every Sunday’s Gospel.</p>
        </Link>
        <Link to="/prayers" className="card" style={{ padding: 14 }}>
          <div style={{ color: 'var(--plum)' }}><Icon name="hands" size={22} /></div>
          <h3 style={{ fontSize: 16, marginTop: 8 }}>Prayers</h3>
          <p className="tiny muted" style={{ marginTop: 3 }}>Rosary, chaplet, stations and daily prayers.</p>
        </Link>
        <Link to="/community" className="card" style={{ padding: 14 }}>
          <div style={{ color: 'var(--sage)' }}><Icon name="people" size={22} /></div>
          <h3 style={{ fontSize: 16, marginTop: 8 }}>Jumuiya, CMA, CWA</h3>
          <p className="tiny muted" style={{ marginTop: 3 }}>How the Church works in your neighbourhood.</p>
        </Link>
        <Link to="/me" className="card" style={{ padding: 14 }}>
          <div style={{ color: 'var(--gold)' }}><Icon name="trophy" size={22} /></div>
          <h3 style={{ fontSize: 16, marginTop: 8 }}>Badges</h3>
          <p className="tiny muted" style={{ marginTop: 3 }}>Your XP, streak and achievements.</p>
        </Link>
      </div>

      {Object.keys(quizScores).length > 0 && (
        <>
          <SectionHead eyebrow="Records" title="Your quiz scores" />
          <div className="stack" style={{ gap: 8 }}>
            {Object.entries(quizScores).slice(0, 5).map(([id, s]) => (
              <div key={id} className="row between card" style={{ padding: '11px 14px' }}>
                <span className="small" style={{ fontWeight: 600 }}>{id.replace('-', ' · lesson ')}</span>
                <span className="pill sage">{s.correct}/{s.total}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
