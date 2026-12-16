import { useMemo, useState } from 'react';
import Art from '../components/Art';
import Icon from '../components/Icons';
import { SectionHead, Tabs } from '../components/UI';
import { useStore } from '../lib/store';
import { PRAYERS, PRAYER_CATEGORIES, ROSARY_SETS, STATIONS } from '../data/prayers';

export default function Prayers() {
  const { prayersRead, togglePrayer } = useStore();
  const [tab, setTab] = useState('daily');
  const [query, setQuery] = useState('');
  const [rosarySet, setRosarySet] = useState('joyful');

  const filtered = useMemo(() => {
    if (query.trim()) {
      const q = query.toLowerCase();
      return PRAYERS.filter((p) => p.title.toLowerCase().includes(q) || p.text.toLowerCase().includes(q));
    }
    return PRAYERS.filter((p) => p.category === tab);
  }, [tab, query]);

  const prayedCount = Object.values(prayersRead).filter(Boolean).length;
  const activeSet = ROSARY_SETS.find((s) => s.key === rosarySet);

  return (
    <div className="screen">
      <div className="eyebrow">Prayer</div>
      <h1 style={{ fontSize: 32, margin: '4px 0 6px' }}>Learn to pray</h1>
      <p className="lead">
        The prayers every Catholic should know, the rosary, the chaplet, the Stations of the Cross, and prayers for your nation and
        your jumuiya.
      </p>

      <div className="card" style={{ marginTop: 16, padding: '12px 14px', display: 'flex', gap: 10, alignItems: 'center' }}>
        <Icon name="search" size={17} style={{ color: 'var(--ink-3)', flex: 'none' }} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search prayers…"
          style={{ border: 0, outline: 'none', background: 'transparent', flex: 1, fontSize: 14, fontFamily: 'var(--font-body)', color: 'var(--ink)' }}
        />
        {query && (
          <button onClick={() => setQuery('')} style={{ border: 0, background: 'none', color: 'var(--ink-3)' }} aria-label="Clear search">
            <Icon name="close" size={15} />
          </button>
        )}
      </div>

      {!query && (
        <div style={{ marginTop: 12 }}>
          <Tabs
            scroll
            options={[
              ...PRAYER_CATEGORIES.map((c) => ({ key: c.key, label: c.name })),
              { key: 'rosary', label: 'Rosary' },
              { key: 'stations', label: 'Stations' },
            ]}
            value={tab}
            onChange={setTab}
          />
        </div>
      )}

      {tab === 'rosary' && !query ? (
        <div className="fade-in" style={{ marginTop: 16 }}>
          <div className="art-banner">
            <Art name="prayer" />
          </div>
          <h2 style={{ fontSize: 25, marginTop: 16 }}>The Holy Rosary</h2>
          <p className="body-text" style={{ marginTop: 8 }}>
            A scriptural prayer that walks through the life of Jesus with Mary. Begin with the Sign of the Cross and the Apostles’
            Creed, then pray five decades: one Our Father, ten Hail Marys and a Glory Be for each mystery.
          </p>

          <div className="row wrap" style={{ gap: 7, marginTop: 14 }}>
            {ROSARY_SETS.map((s) => (
              <button
                key={s.key}
                onClick={() => setRosarySet(s.key)}
                className="pill"
                style={{
                  background: rosarySet === s.key ? s.colour : 'var(--card)',
                  color: rosarySet === s.key ? '#fff' : 'var(--ink-2)',
                  borderColor: rosarySet === s.key ? s.colour : 'var(--line)',
                  padding: '8px 12px',
                  fontSize: 11.5,
                }}
              >
                {s.name.replace('The ', '')}
              </button>
            ))}
          </div>

          <div className="card" style={{ marginTop: 12 }}>
            <div className="row between">
              <h3 style={{ fontSize: 18 }}>{activeSet.name}</h3>
              <span className="pill">{activeSet.day}</span>
            </div>
            <div className="stack" style={{ gap: 10, marginTop: 12 }}>
              {activeSet.mysteries.map((m, i) => (
                <div key={m.title} style={{ paddingBottom: 10, borderBottom: i < 4 ? '1px solid var(--line)' : 'none' }}>
                  <div className="row" style={{ gap: 9, alignItems: 'baseline' }}>
                    <span style={{ fontFamily: 'var(--font-display)', color: activeSet.colour, fontWeight: 700 }}>{i + 1}</span>
                    <h4 style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 800 }}>{m.title}</h4>
                  </div>
                  <p className="tiny" style={{ marginTop: 3, color: 'var(--ink-3)' }}>{m.ref} · Fruit: {m.fruit}</p>
                  <p className="small" style={{ marginTop: 4, lineHeight: 1.5 }}>{m.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="callout" style={{ marginTop: 14 }}>
            <strong>Stuck for words?</strong> Pray one decade slowly. Ten Hail Marys take about a minute. That is enough to begin.
          </div>
        </div>
      ) : tab === 'stations' && !query ? (
        <div className="fade-in" style={{ marginTop: 16 }}>
          <div className="art-banner">
            <Art name="cross" />
          </div>
          <h2 style={{ fontSize: 25, marginTop: 16 }}>The Stations of the Cross</h2>
          <p className="body-text" style={{ marginTop: 8 }}>
            A walking prayer through the Passion of Christ, usually prayed on Fridays in Lent. Move slowly. At each station, read the
            line, look at the cross, and say one honest sentence to Jesus.
          </p>
          <div className="stack" style={{ gap: 8, marginTop: 14 }}>
            {STATIONS.map((s) => (
              <details key={s.n} className="card" style={{ padding: 0 }}>
                <summary style={{ listStyle: 'none', cursor: 'pointer', padding: '13px 15px', display: 'flex', gap: 11, alignItems: 'center' }}>
                  <span style={{ width: 27, height: 27, borderRadius: 9, background: 'var(--terra-soft)', color: 'var(--terra)', display: 'grid', placeItems: 'center', fontSize: 11.5, fontWeight: 800, flex: 'none' }}>
                    {s.n}
                  </span>
                  <span className="grow small" style={{ fontWeight: 700 }}>{s.title}</span>
                  <Icon name="chevronDown" size={15} className="chev" style={{ color: 'var(--ink-3)' }} />
                </summary>
                <div style={{ padding: '0 15px 14px 53px' }}>
                  <p className="tiny" style={{ color: 'var(--terra)', fontWeight: 700 }}>{s.ref}</p>
                  <p className="small" style={{ marginTop: 4, lineHeight: 1.55 }}>{s.meditation}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      ) : (
        <div className="fade-in" style={{ marginTop: 16 }}>
          {query && <p className="tiny muted" style={{ marginBottom: 10 }}>{filtered.length} prayer{filtered.length === 1 ? '' : 's'} found</p>}
          <div className="stack" style={{ gap: 12 }}>
            {filtered.map((p) => {
              const prayed = !!prayersRead[p.id];
              return (
                <div key={p.id} className="prayer-card">
                  <div className="row between" style={{ alignItems: 'flex-start' }}>
                    <h3 className="grow">{p.title}</h3>
                    {prayed && (
                      <span className="pill sage" style={{ flex: 'none' }}>
                        <Icon name="check" size={10} strokeWidth={3} /> Prayed
                      </span>
                    )}
                  </div>
                  {p.note && <p className="tiny muted" style={{ marginTop: 4, lineHeight: 1.45 }}>{p.note}</p>}
                  <p className="prayer-text" style={{ marginTop: 11 }}>{p.text}</p>
                  <button
                    className={`btn btn-sm ${prayed ? 'btn-ghost' : 'btn-gold'}`}
                    style={{ marginTop: 12 }}
                    onClick={() => togglePrayer(p.id)}
                  >
                    <Icon name={prayed ? 'check' : 'hands'} size={14} strokeWidth={2.2} />
                    {prayed ? 'Prayed today' : 'I prayed this'}
                  </button>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="card" style={{ textAlign: 'center', padding: 24 }}>
                <p className="small muted">No prayer found. Try another word.</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="card" style={{ marginTop: 18, background: 'var(--paper-2)' }}>
        <div className="row" style={{ gap: 10 }}>
          <Icon name="info" size={18} style={{ color: 'var(--gold)', flex: 'none' }} />
          <p className="tiny" style={{ lineHeight: 1.55 }}>
            Prayers marked “prayed” earn a few XP, but the point is not the XP. The point is that you actually prayed. You have prayed{' '}
            <strong>{prayedCount}</strong> prayer{prayedCount === 1 ? '' : 's'} in this app.
          </p>
        </div>
      </div>
    </div>
  );
}
