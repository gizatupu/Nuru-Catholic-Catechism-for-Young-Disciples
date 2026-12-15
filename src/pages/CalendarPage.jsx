import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icons';
import { SectionHead, Tabs } from '../components/UI';
import { COLOURS, SEASONS, YEARS, liturgicalYearLetter, seasonInfo } from '../data/calendar';

const ORDER = ['advent', 'christmas', 'ordinary', 'lent', 'triduum', 'easter'];

export default function CalendarPage() {
  const currentYear = liturgicalYearLetter();
  const [yearKey, setYearKey] = useState(currentYear);
  const season = seasonInfo();
  const year = YEARS[yearKey];

  const grouped = useMemo(() => {
    const map = {};
    year.sundays.forEach((s) => {
      map[s.season] = map[s.season] || [];
      map[s.season].push(s);
    });
    return ORDER.filter((k) => map[k]).map((k) => ({ key: k, ...SEASONS[k], sundays: map[k] }));
  }, [year]);

  return (
    <div className="screen">
      <div className="eyebrow">Liturgical calendar</div>
      <h1 style={{ fontSize: 32, margin: '4px 0 6px' }}>The Church’s year</h1>
      <p className="lead">
        The Church reads the Gospels in a three-year cycle: Year A (Matthew), Year B (Mark) and Year C (Luke). Every Sunday has its
        own readings, and every season has its own colour and mood.
      </p>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="row between">
          <div className="row" style={{ gap: 9 }}>
            <span style={{ width: 13, height: 13, borderRadius: 4, background: season.hex }} />
            <div>
              <div className="eyebrow">Right now</div>
              <h3 style={{ fontSize: 18 }}>{season.name}</h3>
            </div>
          </div>
          <span className="pill gold">Year {currentYear} · {YEARS[currentYear].gospel}</span>
        </div>
        <p className="small" style={{ marginTop: 10, lineHeight: 1.55, color: 'var(--ink-2)' }}>{season.idea}</p>
        <div className="callout" style={{ marginTop: 12 }}>
          <strong>Try this:</strong> {season.practice}
        </div>
      </div>

      <SectionHead eyebrow="Three-year cycle" title="Choose a year" sub="The current year is selected automatically." />
      <Tabs
        options={[
          { key: 'A', label: 'Year A · Matthew' },
          { key: 'B', label: 'Year B · Mark' },
          { key: 'C', label: 'Year C · Luke' },
        ]}
        value={yearKey}
        onChange={setYearKey}
      />
      {yearKey === currentYear && (
        <p className="tiny muted" style={{ marginTop: 8 }}>
          <Icon name="checkCircle" size={12} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 4 }} />
          This is the year we are in now. Years change on the First Sunday of Advent.
        </p>
      )}

      <SectionHead eyebrow={`${year.sundays.length} celebrations`} title={year.title} />

      <div className="stack" style={{ gap: 10 }}>
        {grouped.map((g) => (
          <details key={g.key} className="card" open={g.key === season.key} style={{ padding: 0, overflow: 'hidden' }}>
            <summary style={{ listStyle: 'none', cursor: 'pointer', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 12, height: 12, borderRadius: 4, background: g.hex, flex: 'none' }} />
              <div className="grow">
                <h3 style={{ fontSize: 17 }}>{g.name}</h3>
                <p className="tiny muted">{g.when}</p>
              </div>
              <span className="pill" style={{ fontSize: 10 }}>{g.sundays.length}</span>
              <Icon name="chevronDown" size={16} className="chev" />
            </summary>
            <div style={{ padding: '0 12px 14px' }}>
              <p className="tiny" style={{ color: 'var(--ink-3)', lineHeight: 1.5, margin: '0 4px 10px' }}>{g.idea}</p>
              {g.sundays.map((s, i) => (
                <div key={`${g.key}-${i}`} className="sunday" style={{ boxShadow: 'none' }}>
                  <div className="num">
                    {i + 1}
                    <span>Sun</span>
                  </div>
                  <div>
                    <h4>{s.name}</h4>
                    <div className="gospel">{s.ref}</div>
                    <p className="theme">{s.theme}</p>
                  </div>
                </div>
              ))}
            </div>
          </details>
        ))}
      </div>

      <SectionHead eyebrow="Colours" title="What the colours mean" />
      <div className="stack" style={{ gap: 8 }}>
        {Object.entries(COLOURS).map(([key, c]) => (
          <div key={key} className="row card" style={{ padding: '11px 14px', gap: 11 }}>
            <span style={{ width: 22, height: 22, borderRadius: 7, background: c.hex, flex: 'none', boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.06)' }} />
            <div>
              <div className="small" style={{ fontWeight: 700 }}>{c.name}</div>
              <div className="tiny muted">{c.meaning}</div>
            </div>
          </div>
        ))}
      </div>

      <SectionHead eyebrow="Prepare" title="Before Sunday" />
      <div className="card">
        <p className="body-text">
          Read the Gospel before Mass. Ask three questions: What does this passage say about God? What does it say about me? What
          will I do differently this week?
        </p>
        <div className="row wrap" style={{ gap: 8, marginTop: 12 }}>
          <Link to="/learn" className="btn btn-sm btn-ghost"><Icon name="book" size={14} /> Learn more</Link>
          <Link to="/prayers" className="btn btn-sm btn-ghost"><Icon name="hands" size={14} /> Pray</Link>
        </div>
      </div>

      <p className="tiny muted" style={{ textAlign: 'center', marginTop: 20, lineHeight: 1.6 }}>
        Gospel references follow the Roman Lectionary. Some dioceses and religious communities keep additional feasts.
      </p>
    </div>
  );
}
