import { useState } from 'react';
import Art from '../components/Art';
import Icon from '../components/Icons';
import { Accordion, ProgressRing, SectionHead, Tabs } from '../components/UI';
import { useStore } from '../lib/store';
import { CMA, CWA, JUMUIYA_INTRO, WORKS_OF_MERCY } from '../data/jumuiya';

function AssociationView({ data, art }) {
  return (
    <div className="fade-in">
      <div className="hero" style={{ background: 'linear-gradient(150deg, #3a3373, #241f52)' }}>
        <div className="eyebrow" style={{ color: '#e9c483' }}>{data.name} · {data.full}</div>
        <h1 style={{ fontSize: 27 }}>{data.tagline}</h1>
        <p style={{ maxWidth: 270 }}>Patron: {data.patron}</p>
        <div className="hero-art" style={{ width: 150, right: -20, bottom: -14, opacity: 0.85 }}>
          <Art name={art} />
        </div>
      </div>

      <p className="lead" style={{ marginTop: 16 }}>{data.summary}</p>

      <SectionHead eyebrow="Charism" title="What holds it together" />
      <div className="stack" style={{ gap: 9 }}>
        {data.pillars.map((p) => (
          <div key={p.h} className="card" style={{ padding: 15 }}>
            <h3 style={{ fontSize: 16 }}>{p.h}</h3>
            <p className="body-text" style={{ marginTop: 5 }}>{p.p}</p>
          </div>
        ))}
      </div>

      <SectionHead eyebrow="In practice" title="What members actually do" />
      <div className="card">
        {data.activities.map((a, i) => (
          <div key={i} className="row" style={{ gap: 10, alignItems: 'flex-start', padding: '7px 0', borderBottom: i < data.activities.length - 1 ? '1px solid var(--line)' : 'none' }}>
            <Icon name="check" size={14} strokeWidth={2.6} style={{ color: 'var(--sage)', flex: 'none', marginTop: 3 }} />
            <span className="small" style={{ lineHeight: 1.5 }}>{a}</span>
          </div>
        ))}
      </div>

      <SectionHead eyebrow="Join" title="How to become a member" />
      <div className="card">
        {data.join.map((j, i) => (
          <div key={i} className="row" style={{ gap: 11, alignItems: 'flex-start', padding: '7px 0' }}>
            <span className="lesson-num" style={{ width: 26, height: 26, borderRadius: 9, fontSize: 11 }}>{i + 1}</span>
            <span className="small" style={{ lineHeight: 1.5 }}>{j}</span>
          </div>
        ))}
      </div>

      <SectionHead eyebrow="Questions" title="Common questions" />
      <Accordion items={data.faq} idPrefix={data.name} />

      <div className="callout" style={{ marginTop: 16 }}>
        <strong>Note:</strong> {data.note}
      </div>
    </div>
  );
}

export default function Community() {
  const [tab, setTab] = useState('jumuiya');
  const { jumuiyaDone, toggleJumuiya } = useStore();
  const doneCount = Object.values(jumuiyaDone).filter(Boolean).length;

  return (
    <div className="screen">
      <div className="eyebrow">Community</div>
      <h1 style={{ fontSize: 32, margin: '4px 0 6px' }}>Church, close to home</h1>
      <p className="lead">
        The faith is not lived alone. This is where the parish becomes a family: the jumuiya, the men’s and women’s associations, and
        the works of mercy.
      </p>

      <div style={{ marginTop: 16 }}>
        <Tabs
          options={[
            { key: 'jumuiya', label: 'Jumuiya' },
            { key: 'cma', label: 'CMA' },
            { key: 'cwa', label: 'CWA' },
            { key: 'mercy', label: 'Mercy' },
          ]}
          value={tab}
          onChange={setTab}
        />
      </div>

      {tab === 'jumuiya' && (
        <div className="fade-in" style={{ marginTop: 16 }}>
          <div className="art-banner">
            <Art name="jumuiya" />
          </div>
          <h2 style={{ fontSize: 26, marginTop: 16 }}>{JUMUIYA_INTRO.subtitle}</h2>
          <p className="tiny muted" style={{ marginTop: 2, fontStyle: 'italic' }}>{JUMUIYA_INTRO.swahili}</p>
          <p className="body-text" style={{ marginTop: 10 }}>{JUMUIYA_INTRO.summary}</p>

          <SectionHead eyebrow="Why it matters" title="Small enough to know your name" />
          <div className="stack" style={{ gap: 9 }}>
            {JUMUIYA_INTRO.why.map((w) => (
              <div key={w.h} className="card" style={{ padding: 15 }}>
                <h3 style={{ fontSize: 16 }}>{w.h}</h3>
                <p className="body-text" style={{ marginTop: 5 }}>{w.p}</p>
              </div>
            ))}
          </div>

          <SectionHead eyebrow="Leadership" title="Who does what" />
          <div className="stack" style={{ gap: 8 }}>
            {JUMUIYA_INTRO.roles.map((r) => (
              <div key={r.role} className="row card" style={{ padding: '12px 14px', gap: 11, alignItems: 'flex-start' }}>
                <span style={{ width: 30, height: 30, borderRadius: 10, background: 'var(--gold-soft)', color: '#6b4a14', display: 'grid', placeItems: 'center', flex: 'none' }}>
                  <Icon name="user" size={15} strokeWidth={2} />
                </span>
                <div>
                  <div className="small" style={{ fontWeight: 800 }}>{r.role}</div>
                  <div className="tiny muted" style={{ marginTop: 2, lineHeight: 1.45 }}>{r.task}</div>
                </div>
              </div>
            ))}
          </div>

          <SectionHead eyebrow="Meeting" title="A good jumuiya meeting" sub="About 80 minutes, and it ends on time." />
          <div className="card" style={{ padding: '6px 14px' }}>
            {JUMUIYA_INTRO.meeting.map((m, i) => (
              <div key={m.step} style={{ padding: '11px 0', borderBottom: i < JUMUIYA_INTRO.meeting.length - 1 ? '1px solid var(--line)' : 'none' }}>
                <div className="row between">
                  <span className="small" style={{ fontWeight: 700 }}>{i + 1}. {m.step}</span>
                  <span className="pill" style={{ padding: '2px 8px', fontSize: 9.5 }}>{m.time}</span>
                </div>
                <p className="tiny muted" style={{ marginTop: 3, lineHeight: 1.5 }}>{m.detail}</p>
              </div>
            ))}
          </div>

          <SectionHead eyebrow="Method" title="Gospel sharing in 8 steps" sub="The heart of every jumuiya meeting." />
          <div className="card">
            {JUMUIYA_INTRO.gospelSharing.map((g, i) => (
              <div key={i} className="row" style={{ gap: 11, alignItems: 'flex-start', padding: '7px 0' }}>
                <span
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    background: i === 6 ? 'var(--terra)' : 'var(--paper-2)',
                    color: i === 6 ? '#fff' : 'var(--ink-2)',
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 11,
                    fontWeight: 800,
                    flex: 'none',
                  }}
                >
                  {i + 1}
                </span>
                <span className="small" style={{ lineHeight: 1.5 }}>{g}</span>
              </div>
            ))}
          </div>

          <SectionHead eyebrow="Rhythm" title="Through the year" />
          <div className="stack" style={{ gap: 7 }}>
            {JUMUIYA_INTRO.year.map((y) => (
              <div key={y.period} className="row card" style={{ padding: '11px 14px', gap: 12, alignItems: 'flex-start' }}>
                <span className="pill gold" style={{ flex: 'none' }}>{y.period}</span>
                <span className="tiny" style={{ lineHeight: 1.5 }}>{y.activity}</span>
              </div>
            ))}
          </div>

          <SectionHead eyebrow="Young people" title="Take your place" />
          <div className="card">
            {JUMUIYA_INTRO.youth.map((y, i) => (
              <div key={i} className="row" style={{ gap: 10, alignItems: 'flex-start', padding: '6px 0' }}>
                <Icon name="spark" size={14} strokeWidth={2.2} style={{ color: 'var(--gold)', flex: 'none', marginTop: 3 }} />
                <span className="small" style={{ lineHeight: 1.5 }}>{y}</span>
              </div>
            ))}
          </div>

          <SectionHead
            eyebrow="Your service"
            title="This month’s challenge"
            action={<ProgressRing value={doneCount / JUMUIYA_INTRO.checklist.length} size={44} stroke={5} label={`${doneCount}`} sub="done" />}
          />
          <div className="stack" style={{ gap: 8 }}>
            {JUMUIYA_INTRO.checklist.map((c) => {
              const done = !!jumuiyaDone[c.id];
              return (
                <button key={c.id} className="card" onClick={() => toggleJumuiya(c.id)} style={{ display: 'flex', gap: 11, alignItems: 'center', textAlign: 'left', padding: 13, borderColor: done ? '#c8dcc7' : 'var(--line)', background: done ? '#f2f8f2' : 'var(--card)' }}>
                  <span style={{ width: 22, height: 22, borderRadius: 7, border: '1.6px solid', borderColor: done ? 'var(--sage)' : 'var(--line)', background: done ? 'var(--sage)' : 'transparent', color: '#fff', display: 'grid', placeItems: 'center', flex: 'none' }}>
                    {done && <Icon name="check" size={13} strokeWidth={3} />}
                  </span>
                  <span className="small" style={{ textDecoration: done ? 'line-through' : 'none', opacity: done ? 0.65 : 1 }}>{c.text}</span>
                </button>
              );
            })}
          </div>

          <SectionHead eyebrow="Questions" title="About jumuiya" />
          <Accordion items={JUMUIYA_INTRO.faq} idPrefix="jm" />
        </div>
      )}

      {tab === 'cma' && <AssociationView data={CMA} art="cma" />}
      {tab === 'cwa' && <AssociationView data={CWA} art="cwa" />}

      {tab === 'mercy' && (
        <div className="fade-in" style={{ marginTop: 16 }}>
          <div className="art-banner">
            <Art name="poor" />
          </div>
          <h2 style={{ fontSize: 25, marginTop: 16 }}>The works of mercy</h2>
          <p className="body-text" style={{ marginTop: 8 }}>
            “Whatever you did for one of the least of these, you did for me” (Matthew 25:40). The Church has always listed the works
            of mercy as the practical shape of love. They are simple enough for a child and deep enough for a saint.
          </p>

          <SectionHead eyebrow="For the body" title="Corporal works" />
          <div className="card">
            {WORKS_OF_MERCY.corporal.map((w, i) => (
              <div key={w} className="row" style={{ gap: 10, padding: '7px 0', borderBottom: i < WORKS_OF_MERCY.corporal.length - 1 ? '1px solid var(--line)' : 'none' }}>
                <Icon name="heart" size={14} strokeWidth={2} style={{ color: 'var(--terra)', flex: 'none' }} />
                <span className="small">{w}</span>
              </div>
            ))}
          </div>

          <SectionHead eyebrow="For the spirit" title="Spiritual works" />
          <div className="card">
            {WORKS_OF_MERCY.spiritual.map((w, i) => (
              <div key={w} className="row" style={{ gap: 10, padding: '7px 0', borderBottom: i < WORKS_OF_MERCY.spiritual.length - 1 ? '1px solid var(--line)' : 'none' }}>
                <Icon name="star" size={14} strokeWidth={2} style={{ color: 'var(--gold)', flex: 'none' }} />
                <span className="small">{w}</span>
              </div>
            ))}
          </div>

          <div className="callout" style={{ marginTop: 16 }}>
            <strong>Start small:</strong> choose one work of mercy and do it this week — visit a sick neighbour, forgive someone who
            annoyed you, or give food to a family that lacks it.
          </div>
        </div>
      )}
    </div>
  );
}
