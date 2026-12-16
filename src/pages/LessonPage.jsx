import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Art from '../components/Art';
import Ink from '../components/Ink';
import { inkFor } from '../lib/inkMap';
import Icon from '../components/Icons';
import Quiz from '../components/Quiz';
import { Accordion, VerseBlock } from '../components/UI';
import { useStore } from '../lib/store';
import { findLesson, levelOfLesson } from '../data/levels';

const TABS = [
  { key: 'story', label: 'Story' },
  { key: 'teaching', label: 'Teaching' },
  { key: 'scripture', label: 'Scripture' },
  { key: 'life', label: 'Real life' },
  { key: 'qa', label: 'Q & A' },
  { key: 'quiz', label: 'Quiz' },
];

export default function LessonPage() {
  const { lessonId } = useParams();
  const lesson = findLesson(lessonId);
  const level = levelOfLesson(lessonId);
  const store = useStore();
  const { completedLessons, quizScores, savedVerses, toggleSavedVerse, completeLesson, recordQuiz } = store;
  const [tab, setTab] = useState('story');
  const [checked, setChecked] = useState({});

  const savedRefs = useMemo(() => new Set(savedVerses.map((v) => v.ref)), [savedVerses]);

  if (!lesson) {
    return (
      <div className="screen">
        <p className="lead">Lesson not found.</p>
        <Link to="/learn" className="btn btn-primary">Back to lessons</Link>
      </div>
    );
  }

  const isDone = !!completedLessons[lesson.id];
  const score = quizScores[lesson.id];
  const tabIndex = TABS.findIndex((t) => t.key === tab);

  function goNext() {
    if (tabIndex < TABS.length - 1) setTab(TABS[tabIndex + 1].key);
  }
  function goPrev() {
    if (tabIndex > 0) setTab(TABS[tabIndex - 1].key);
  }

  function finishQuiz(correct, total) {
    recordQuiz(lesson.id, correct, total);
    if (!isDone) completeLesson(lesson.id);
  }

  return (
    <div className="screen">
      <div className="row between" style={{ marginBottom: 12 }}>
        <Link to={`/learn/${level.id}`} className="row" style={{ gap: 6, color: 'var(--ink-3)', fontSize: 12.5, fontWeight: 700 }}>
          <Icon name="chevronLeft" size={15} /> {level.name}
        </Link>
        {isDone && (
          <span className="pill sage"><Icon name="check" size={11} strokeWidth={2.6} /> Completed</span>
        )}
      </div>

      <div className="lesson-head" style={{ marginTop: 4 }}>
        <div className="art-banner" style={{ maxHeight: 240 }}>
          <Art name={lesson.art} />
        </div>
        <div>
          <div className="eyebrow">Lesson {lesson.id.split('-')[1]} · {level.ages}</div>
          <h1 style={{ fontSize: 30, lineHeight: 1.08, margin: '5px 0 6px' }}>{lesson.title}</h1>
          <p className="small muted">{lesson.subtitle}</p>
          <div className="row wrap" style={{ gap: 7, marginTop: 12 }}>
            <span className="pill"><Icon name="clock" size={11} strokeWidth={2.2} /> {lesson.minutes} min</span>
            <span className="pill gold"><Icon name="star" size={11} strokeWidth={2.4} /> +50 XP</span>
            <span className="pill plum">{lesson.catechism}</span>
            {score && <span className="pill sage">Quiz {score.correct}/{score.total}</span>}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14, background: 'linear-gradient(130deg,#fdf6e5,#fbf1dd)', borderColor: '#eeddba' }}>
        <div className="eyebrow" style={{ color: 'var(--terra)' }}>Big idea</div>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 17, lineHeight: 1.4, marginTop: 4, color: '#4a3520' }}>
          {lesson.bigIdea}
        </p>
      </div>

      <div style={{ position: 'sticky', top: 68, zIndex: 20, padding: '12px 0 10px', background: 'linear-gradient(180deg, rgba(251,246,236,0.96), rgba(251,246,236,0.86))', backdropFilter: 'blur(6px)' }}>
        <div className="tabs scroll">
          {TABS.map((t) => (
            <button key={t.key} className={tab === t.key ? 'active' : ''} onClick={() => setTab(t.key)}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'story' && (
        <div className="fade-in">
          <div className="row" style={{ gap: 8, marginBottom: 10 }}>
            <span className="pill terra">Story</span>
            <span className="tiny muted">A true-to-life story to open the lesson</span>
          </div>
          <div className="ink-banner lesson-ink">
            <Ink name={inkFor(lesson.art)} />
          </div>
          <h2 style={{ fontSize: 23, lineHeight: 1.2, marginTop: 14 }}>{lesson.story.title}</h2>
          <div style={{ marginTop: 12 }}>
            {lesson.story.text.map((p, i) => (
              <p key={i} className="body-text" style={{ fontFamily: i === 0 ? 'var(--font-display)' : undefined, fontSize: i === 0 ? 16 : 14.5 }}>
                {p}
              </p>
            ))}
          </div>
          <div className="callout" style={{ marginTop: 16 }}>
            <strong>Think about it:</strong> Which person in the story do you recognise in yourself? What would you have done differently?
          </div>
        </div>
      )}

      {tab === 'teaching' && (
        <div className="fade-in">
          <div className="row" style={{ gap: 8, marginBottom: 10 }}>
            <span className="pill plum">Catholic teaching</span>
            <span className="tiny muted">{lesson.catechism}</span>
          </div>
          {lesson.teaching.map((t, i) => (
            <div key={i} className="card" style={{ marginBottom: 11 }}>
              <h3 style={{ fontSize: 17, lineHeight: 1.25 }}>{t.h}</h3>
              <p className="body-text" style={{ marginTop: 7 }}>{t.p}</p>
            </div>
          ))}
          <div className="callout">
            <strong>Where this comes from:</strong> the Catechism of the Catholic Church ({lesson.catechism}) and Scripture. Your
            catechist can help you go deeper.
          </div>
        </div>
      )}

      {tab === 'scripture' && (
        <div className="fade-in">
          <div className="row" style={{ gap: 8, marginBottom: 12 }}>
            <span className="pill gold">Bible verses</span>
            <span className="tiny muted">Save the ones you want to memorise</span>
          </div>
          <div className="stack">
            {lesson.verses.map((v) => (
              <VerseBlock key={v.ref} verse={v} saved={savedRefs.has(v.ref)} onSave={toggleSavedVerse} />
            ))}
          </div>
          <div className="card" style={{ marginTop: 14 }}>
            <div className="eyebrow">How to pray with this</div>
            <p className="body-text" style={{ marginTop: 5 }}>
              Read the verse slowly twice. Notice one word that stands out. Ask: what is God saying to me in this word today? Then
              speak to him in your own words, and sit in silence for a minute.
            </p>
          </div>
        </div>
      )}

      {tab === 'life' && (
        <div className="fade-in">
          <div className="row" style={{ gap: 8, marginBottom: 12 }}>
            <span className="pill sage">Real life</span>
            <span className="tiny muted">Choose one to do this week</span>
          </div>
          <div className="stack" style={{ gap: 9 }}>
            {lesson.application.map((a, i) => (
              <button
                key={i}
                className="card"
                onClick={() => setChecked((c) => ({ ...c, [i]: !c[i] }))}
                style={{ display: 'flex', gap: 11, alignItems: 'flex-start', textAlign: 'left', padding: 14 }}
              >
                <span
                  style={{
                    width: 23,
                    height: 23,
                    borderRadius: 8,
                    border: '1.6px solid',
                    borderColor: checked[i] ? 'var(--sage)' : 'var(--line)',
                    background: checked[i] ? 'var(--sage)' : 'transparent',
                    color: '#fff',
                    display: 'grid',
                    placeItems: 'center',
                    flex: 'none',
                    marginTop: 1,
                  }}
                >
                  {checked[i] && <Icon name="check" size={13} strokeWidth={3} />}
                </span>
                <span className="small" style={{ lineHeight: 1.55, textDecoration: checked[i] ? 'line-through' : 'none', opacity: checked[i] ? 0.6 : 1 }}>
                  {a}
                </span>
              </button>
            ))}
          </div>
          <div className="card" style={{ marginTop: 14, background: 'var(--paper-2)' }}>
            <div className="row" style={{ gap: 10 }}>
              <Icon name="people" size={18} style={{ color: 'var(--sage)', flex: 'none' }} />
              <p className="small" style={{ lineHeight: 1.55 }}>
                <strong>Discuss it:</strong> bring one of these to your jumuiya meeting or to your family prayer time. Faith grows
                when it is spoken aloud.
              </p>
            </div>
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={goNext}>
            Questions & answers <Icon name="chevronRight" size={16} />
          </button>
        </div>
      )}

      {tab === 'qa' && (
        <div className="fade-in">
          <div className="row" style={{ gap: 8, marginBottom: 12 }}>
            <span className="pill">Questions & answers</span>
            <span className="tiny muted">Tap to reveal</span>
          </div>
          <Accordion items={lesson.qa} idPrefix={lesson.id} />
          <div className="card" style={{ marginTop: 14 }}>
            <div className="eyebrow">Your own question</div>
            <p className="body-text" style={{ marginTop: 5 }}>
              Write down one question you still have about this lesson. Bring it to your catechist, your parents, or your jumuiya.
              Asking is not a lack of faith — it is how faith grows.
            </p>
          </div>
          <button className="btn btn-primary btn-block" style={{ marginTop: 16 }} onClick={() => setTab('quiz')}>
            Take the quiz <Icon name="chevronRight" size={16} />
          </button>
        </div>
      )}

      {tab === 'quiz' && (
        <div className="fade-in">
          <div className="row" style={{ gap: 8, marginBottom: 12 }}>
            <span className="pill gold">Quiz</span>
            <span className="tiny muted">{lesson.quiz.length} questions</span>
          </div>
          <div className="card">
            <Quiz key={lesson.id} questions={lesson.quiz} onComplete={finishQuiz} />
          </div>

          <div className="card" style={{ marginTop: 14 }}>
            <div className="eyebrow">Prayer</div>
            <p className="prayer-text" style={{ marginTop: 8, fontSize: 14 }}>{lesson.prayer}</p>
          </div>

          <div className="card" style={{ marginTop: 12, display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ width: 42, height: 42, borderRadius: '50%', background: 'radial-gradient(circle at 32% 28%, #fbe9c5, #e8c07c)', display: 'grid', placeItems: 'center', color: '#7a5117', flex: 'none' }}>
              <Icon name="star" size={19} strokeWidth={2} />
            </span>
            <div>
              <div className="eyebrow">Saint of this lesson</div>
              <p className="small" style={{ fontWeight: 700, marginTop: 2 }}>{lesson.saint.name}</p>
              <p className="tiny muted" style={{ marginTop: 2, lineHeight: 1.45 }}>{lesson.saint.note}</p>
            </div>
          </div>

          {!isDone && (
            <button className="btn btn-indigo btn-block" style={{ marginTop: 16 }} onClick={() => completeLesson(lesson.id)}>
              <Icon name="checkCircle" size={17} /> Mark lesson complete
            </button>
          )}
          {isDone && (
            <div className="card" style={{ marginTop: 16, textAlign: 'center', borderColor: '#c8dcc7', background: '#eef6ee' }}>
              <Icon name="checkCircle" size={22} style={{ color: 'var(--sage)', margin: '0 auto 6px' }} />
              <p className="small" style={{ fontWeight: 700, color: '#2f5540' }}>Lesson complete</p>
              <p className="tiny" style={{ color: '#3f6b51', marginTop: 3 }}>Continue to the next lesson in {level.name}.</p>
            </div>
          )}
        </div>
      )}

      {tab !== 'life' && tab !== 'qa' && (
        <div className="row" style={{ gap: 10, marginTop: 18 }}>
          <button className="btn btn-ghost" onClick={goPrev} disabled={tabIndex === 0} aria-label="Previous section">
            <Icon name="chevronLeft" size={16} />
          </button>
          {tabIndex < TABS.length - 1 ? (
            <button className="btn btn-indigo grow" onClick={goNext}>
              Next: {TABS[tabIndex + 1].label}
            </button>
          ) : (
            <Link to={`/learn/${level.id}`} className="btn btn-gold grow">
              {isDone ? 'Back to the level' : 'Finish this lesson'}
              <Icon name="chevronRight" size={15} />
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
