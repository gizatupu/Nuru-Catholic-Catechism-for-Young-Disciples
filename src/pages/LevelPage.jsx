import { Link, useParams } from 'react-router-dom';
import Art from '../components/Art';
import Icon from '../components/Icons';
import { ProgressRing, SectionHead } from '../components/UI';
import { useStore } from '../lib/store';
import { findLevel } from '../data/levels';

export default function LevelPage() {
  const { levelId } = useParams();
  const level = findLevel(levelId);
  const { completedLessons, quizScores } = useStore();

  if (!level) {
    return (
      <div className="screen">
        <p className="lead">Level not found.</p>
        <Link className="btn btn-primary" to="/learn">Back to levels</Link>
      </div>
    );
  }

  const done = level.lessons.filter((l) => completedLessons[l.id]).length;
  const pct = done / level.lessons.length;

  return (
    <div className="screen">
      <Link to="/learn" className="row" style={{ gap: 6, color: 'var(--ink-3)', fontSize: 12.5, fontWeight: 700, marginBottom: 12 }}>
        <Icon name="chevronLeft" size={15} /> All levels
      </Link>

      <div className="hero" style={{ background: `linear-gradient(150deg, ${level.color}, #241f52 92%)` }}>
        <div className="eyebrow">Level {level.id} · {level.ages}</div>
        <h1>{level.name}</h1>
        <p style={{ maxWidth: 290 }}>{level.tagline}</p>
        <div className="row" style={{ gap: 12, marginTop: 16 }}>
          <ProgressRing value={pct} size={52} label={`${done}/${level.lessons.length}`} sub="lessons" track="rgba(255,255,255,0.18)" color="#f3d49a" />
          <div className="small" style={{ color: 'rgba(248,241,227,0.82)', lineHeight: 1.45 }}>
            {done === 0 ? 'Not started yet' : done === level.lessons.length ? 'Level complete — well done!' : `${level.lessons.length - done} lesson${level.lessons.length - done > 1 ? 's' : ''} to go`}
          </div>
        </div>
        <div className="hero-art hero-art-sm">
          <Art name={level.art} />
        </div>
      </div>

      <p className="lead" style={{ marginTop: 16 }}>{level.description}</p>

      <SectionHead eyebrow={`${level.lessons.length} lessons`} title="The path" />

      <div className="stack" style={{ gap: 9 }}>
        {level.lessons.map((lesson, i) => {
          const isDone = !!completedLessons[lesson.id];
          const score = quizScores[lesson.id];
          return (
            <Link key={lesson.id} to={`/lesson/${lesson.id}`} className={`lesson-row${isDone ? ' done' : ''}`}>
              <span className="lesson-num">{isDone ? <Icon name="check" size={16} strokeWidth={2.8} /> : i + 1}</span>
              <div className="grow">
                <h4>{lesson.title}</h4>
                <p>{lesson.subtitle}</p>
              </div>
              {score ? <span className="pill sage" style={{ padding: '3px 8px', fontSize: 10 }}>{score.correct}/{score.total}</span> : <Icon name="chevronRight" size={16} className="lock" />}
            </Link>
          );
        })}
      </div>

      <div className="card" style={{ marginTop: 18, background: 'var(--paper-2)' }}>
        <div className="row" style={{ gap: 10 }}>
          <Icon name="info" size={18} style={{ color: 'var(--gold)', flex: 'none' }} />
          <p className="small" style={{ lineHeight: 1.55 }}>
            Lessons follow the Catechism of the Catholic Church. Each lesson ends with questions to discuss with your catechist,
            parent or jumuiya — faith is learned together.
          </p>
        </div>
      </div>

      {done === level.lessons.length && (
        <div className="card dark" style={{ marginTop: 16, textAlign: 'center' }}>
          <Icon name="trophy" size={30} style={{ color: '#f3d49a', margin: '0 auto 8px' }} />
          <h3 style={{ fontSize: 20 }}>Level complete</h3>
          <p className="small" style={{ color: 'rgba(248,241,227,0.78)', marginTop: 5 }}>
            You have finished {level.name}. Keep going to the next level.
          </p>
          {level.id < 6 && (
            <Link to={`/learn/${level.id + 1}`} className="btn btn-gold btn-sm" style={{ marginTop: 12 }}>
              Next level <Icon name="chevronRight" size={14} />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
