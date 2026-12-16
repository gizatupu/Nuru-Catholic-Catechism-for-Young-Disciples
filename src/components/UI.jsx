import { useState } from 'react';
import Icon from './Icons';

export function SectionHead({ eyebrow, title, sub, action }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function ProgressRing({ value = 0, size = 62, stroke = 6, color = '#c8913c', label, sub, track = '#efe3cd' }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, value));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: 'stroke-dashoffset 0.8s cubic-bezier(0.22,0.9,0.3,1)' }}
        />
      </svg>
      <div className="ring-label">
        {label != null ? <b>{label}</b> : <b>{Math.round(pct * 100)}%</b>}
        {sub && <span>{sub}</span>}
      </div>
    </div>
  );
}

export function Accordion({ items, idPrefix = 'acc' }) {
  return (
    <div>
      {items.map((item, i) => (
        <details className="acc" key={`${idPrefix}-${i}`}>
          <summary>
            <span className="q-mark">Q</span>
            <span className="grow">{item.q}</span>
            <Icon name="chevronDown" size={17} className="chev" />
          </summary>
          <div className="acc-body">{item.a}</div>
        </details>
      ))}
    </div>
  );
}

export function Stat({ value, label, icon, tone = 'gold' }) {
  return (
    <div className="card" style={{ padding: '13px 14px', display: 'flex', alignItems: 'center', gap: 11 }}>
      <span
        style={{
          width: 34,
          height: 34,
          borderRadius: 11,
          display: 'grid',
          placeItems: 'center',
          background: tone === 'sage' ? 'var(--sage-soft)' : tone === 'terra' ? 'var(--terra-soft)' : 'var(--gold-soft)',
          color: tone === 'sage' ? 'var(--sage)' : tone === 'terra' ? 'var(--terra)' : 'var(--gold)',
          flex: 'none',
        }}
      >
        <Icon name={icon} size={17} strokeWidth={2} />
      </span>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1.05, fontWeight: 650 }}>{value}</div>
        <div className="tiny muted" style={{ marginTop: 2 }}>{label}</div>
      </div>
    </div>
  );
}

export function Tabs({ options, value, onChange, scroll = false }) {
  return (
    <div className={`tabs${scroll ? ' scroll' : ''}`} role="tablist">
      {options.map((o) => {
        const key = typeof o === 'string' ? o : o.key;
        const label = typeof o === 'string' ? o : o.label;
        return (
          <button key={key} role="tab" aria-selected={value === key} className={value === key ? 'active' : ''} onClick={() => onChange(key)}>
            {label}
          </button>
        );
      })}
    </div>
  );
}

export function VerseBlock({ verse, saved, onSave }) {
  return (
    <div className="verse">
      <q>{verse.text}</q>
      <cite>{verse.ref}</cite>
      {onSave && (
        <button
          onClick={() => onSave(verse)}
          className="btn btn-sm btn-ghost"
          style={{ marginTop: 10, padding: '6px 11px', fontSize: 11 }}
          aria-pressed={saved}
        >
          <Icon name="bookmark" size={13} strokeWidth={2} />
          {saved ? 'Saved' : 'Save verse'}
        </button>
      )}
    </div>
  );
}

export function EmptyState({ icon = 'spark', title, sub }) {
  return (
    <div className="card" style={{ textAlign: 'center', padding: '28px 20px' }}>
      <div style={{ display: 'grid', placeItems: 'center', marginBottom: 10, color: 'var(--gold)' }}>
        <Icon name={icon} size={30} strokeWidth={1.6} />
      </div>
      <h3 style={{ fontSize: 17 }}>{title}</h3>
      {sub && <p className="small muted" style={{ marginTop: 6 }}>{sub}</p>}
    </div>
  );
}

export function SegmentedList({ children }) {
  return <div className="stack" style={{ gap: 9 }}>{children}</div>;
}

export function useDisclosure(initial = false) {
  const [open, setOpen] = useState(initial);
  return [open, () => setOpen((o) => !o)];
}
