import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Icon from '../components/Icons';
import Ink from '../components/Ink';
import { VerseBlock } from '../components/UI';
import { useStore } from '../lib/store';
import { getStory, neighbours } from '../data/stories';
import { findLesson, levelOfLesson } from '../data/levels';

export default function Story() {
  const { storyId } = useParams();
  const { markStoryRead, savedVerses = [], toggleSavedVerse } = useStore();
  const story = getStory(storyId);

  useEffect(() => {
    if (story) markStoryRead(story.id);
  }, [story, markStoryRead]);

  if (!story) {
    return (
      <div className="screen">
        <h1>Story not found</h1>
        <Link className="btn" to="/stories">
          Back to stories
        </Link>
      </div>
    );
  }

  const { prev, next } = neighbours(story.id);
  const lesson = story.lesson ? findLesson(story.lesson) : null;
  const level = lesson ? levelOfLesson(lesson.id) : null;
  const saved = savedVerses.some((v) => v.ref === story.verse.ref);

  return (
    <div className="screen story-detail">
      <Link to="/stories" className="back-link">
        <Icon name="arrowLeft" size={15} strokeWidth={2} />
        All stories
      </Link>

      <div className="ink-banner">
        <Ink name={story.art} />
      </div>

      <div className="row" style={{ gap: 6, marginTop: 16, flexWrap: 'wrap' }}>
        <span className="pill gold">{story.collectionLabel}</span>
        <span className="pill">{story.ref}</span>
        <span className="pill sage">{story.era}</span>
      </div>

      <h1 style={{ fontSize: 32, lineHeight: 1.08, marginTop: 12 }}>{story.title}</h1>
      <p className="lead" style={{ marginTop: 8 }}>
        {story.summary}
      </p>

      <article className="story-text">
        {story.tell.map((p, i) => (
          <p key={i} className={i === 0 ? 'dropcap' : undefined}>
            {p}
          </p>
        ))}
      </article>

      <div className="callout callout-little">
        <span className="callout-tag">
          <Icon name="spark" size={13} strokeWidth={2} /> For the little ones
        </span>
        <p>{story.little}</p>
      </div>

      <VerseBlock
        verse={story.verse}
        saved={saved}
        onSave={() => toggleSavedVerse(story.verse)}
      />

      <details className="deep-card">
        <summary>
          <span className="row" style={{ gap: 8 }}>
            <Icon name="bookOpen" size={16} strokeWidth={2} />
            <b>Go deeper</b>
          </span>
          <Icon name="chevronDown" size={16} strokeWidth={2} className="chev" />
        </summary>
        <p>{story.deep}</p>
      </details>

      <div className="callout callout-wonder">
        <span className="callout-tag">
          <Icon name="compass" size={13} strokeWidth={2} /> Wonder about it
        </span>
        <p>{story.wonder}</p>
      </div>

      {lesson && (
        <Link to={`/lesson/${lesson.id}`} className="card card-link" style={{ marginTop: 14 }}>
          <div className="row" style={{ gap: 12 }}>
            <span className="lesson-link-icon">
              <Icon name="book" size={18} strokeWidth={2} />
            </span>
            <div style={{ flex: 1 }}>
              <span className="tiny muted" style={{ letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Catechism lesson
              </span>
              <b style={{ display: 'block', marginTop: 2 }}>{lesson.title}</b>
              <span className="tiny muted">{level ? `${level.name} · Lesson ${lesson.id.split('-')[1]}` : 'Continue in Learn'}</span>
            </div>
            <Icon name="chevronRight" size={16} strokeWidth={2} />
          </div>
        </Link>
      )}

      <div className="story-nav">
        {prev ? (
          <Link to={`/stories/${prev.id}`} className="story-nav-btn">
            <Icon name="chevronLeft" size={15} strokeWidth={2} />
            <span>
              <span className="tiny muted">Previous</span>
              <b>{prev.title}</b>
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link to={`/stories/${next.id}`} className="story-nav-btn right">
            <span>
              <span className="tiny muted">Next</span>
              <b>{next.title}</b>
            </span>
            <Icon name="chevronRight" size={15} strokeWidth={2} />
          </Link>
        )}
      </div>
    </div>
  );
}
