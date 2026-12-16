import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icons';
import Ink from '../components/Ink';
import { SectionHead, Tabs } from '../components/UI';
import { useStore } from '../lib/store';
import { COLLECTIONS, STORIES, searchStories } from '../data/stories';

const TABS = [
  { value: 'all', label: `All ${STORIES.length}` },
  ...COLLECTIONS.map((c) => ({ value: c.key, label: `${c.label} ${c.items.length}` })),
];

export default function Stories() {
  const { storiesRead = {} } = useStore();
  const [collection, setCollection] = useState('all');
  const [q, setQ] = useState('');

  const readCount = Object.keys(storiesRead).length;
  const results = useMemo(() => searchStories(q, collection), [q, collection]);

  const groups = useMemo(() => {
    const map = new Map();
    results.forEach((s) => {
      const key = `${s.collection}|${s.era}`;
      if (!map.has(key)) map.set(key, { collection: s.collection, era: s.era, items: [] });
      map.get(key).items.push(s);
    });
    return [...map.values()];
  }, [results]);

  const activeCollection = COLLECTIONS.find((c) => c.key === collection);

  return (
    <div className="screen">
      <div className="stories-hero">
        <div className="stories-hero-art">
          <Ink name="creation" />
        </div>
        <div>
          <p className="eyebrow">Bible stories</p>
          <h1 style={{ fontSize: 34, lineHeight: 1.05, marginTop: 6 }}>The story God keeps telling</h1>
          <p className="lead" style={{ marginTop: 8 }}>
            {STORIES.length} stories and parables, from the first morning of the world to the fire of Pentecost.
            Read them aloud, wonder about them, and notice how every one of them leans toward Jesus.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 14 }}>
        <div className="story-progress-ring">
          <b>{readCount}</b>
          <span>read</span>
        </div>
        <div style={{ flex: 1 }}>
          <div className="row between" style={{ marginBottom: 6 }}>
            <b style={{ fontSize: 13 }}>Your journey through the Bible</b>
            <span className="tiny muted">
              {readCount} / {STORIES.length}
            </span>
          </div>
          <div className="bar">
            <i style={{ width: `${Math.round((readCount / STORIES.length) * 100)}%` }} />
          </div>
          <p className="tiny muted" style={{ marginTop: 7 }}>
            Every story you open earns 12 XP and counts toward the Story Scholar badge.
          </p>
        </div>
      </div>

      <div className="search-field" style={{ marginTop: 16 }}>
        <Icon name="search" size={16} strokeWidth={2} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a story, a person, a place…"
          aria-label="Search Bible stories"
        />
        {q && (
          <button onClick={() => setQ('')} className="icon-btn" aria-label="Clear search">
            <Icon name="close" size={15} strokeWidth={2} />
          </button>
        )}
      </div>

      <div style={{ marginTop: 12 }}>
        <Tabs options={TABS} value={collection} onChange={setCollection} scroll />
      </div>

      {activeCollection && !q && (
        <p className="tiny muted" style={{ marginTop: 12, lineHeight: 1.55 }}>
          {activeCollection.note}
        </p>
      )}

      {results.length === 0 && (
        <div className="card" style={{ marginTop: 16, textAlign: 'center' }}>
          <p className="lead">No story matches “{q}”.</p>
          <p className="tiny muted">Try a name like Moses, Mary or Zacchaeus.</p>
        </div>
      )}

      {groups.map((g) => (
        <section key={`${g.collection}-${g.era}`}>
          <SectionHead
            eyebrow={COLLECTIONS.find((c) => c.key === g.collection)?.label}
            title={g.era}
            sub={`${g.items.length} ${g.items.length === 1 ? 'story' : 'stories'}`}
          />
          <div className="story-list">
            {g.items.map((s) => (
              <Link key={s.id} to={`/stories/${s.id}`} className="story-row">
                <div className="story-thumb">
                  <Ink name={s.art} />
                </div>
                <div className="story-row-text">
                  <div className="row" style={{ gap: 7 }}>
                    <b>{s.title}</b>
                    {storiesRead[s.id] && <span className="story-read-dot" title="Read" />}
                  </div>
                  <span className="story-ref">{s.ref}</span>
                  <p>{s.summary}</p>
                </div>
                <Icon name="chevronRight" size={16} strokeWidth={2} />
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
