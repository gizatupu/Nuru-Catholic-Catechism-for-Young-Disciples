import { useState } from 'react';
import Art from '../components/Art';
import Icon from '../components/Icons';
import { useStore } from '../lib/store';
import { LEVELS } from '../data/levels';

const AGES = [
  { band: '8–9', level: 1, label: 'Little Lights' },
  { band: '10–11', level: 2, label: 'Young Disciples' },
  { band: '11–12', level: 3, label: 'Faith Explorers' },
  { band: '13–14', level: 4, label: 'Courageous Witnesses' },
  { band: '15–16', level: 5, label: 'Faithful Servants' },
  { band: '17–18', level: 6, label: 'Apostles in Training' },
];

export default function Onboarding() {
  const { setProfile } = useStore();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState(null);

  const chosen = age ? AGES.find((a) => a.band === age) : null;

  function finish() {
    setProfile({
      onboarded: true,
      name: name.trim() || 'Friend',
      ageBand: age,
      levelId: chosen ? chosen.level : 1,
    });
  }

  return (
    <div className="onboard-wrap">
      <div className="row" style={{ gap: 10, marginBottom: 8 }}>
        <span className="brand-mark">
          <Icon name="cross" size={19} strokeWidth={2.2} />
        </span>
        <div>
          <div className="brand-name">Nuru</div>
          <div className="brand-sub">Catholic Catechism</div>
        </div>
      </div>

      <div className="onboard-inner">
        <div className="onboard-card">
        {step === 0 && (
          <div className="fade-in">
            <div style={{ borderRadius: 28, overflow: 'hidden', boxShadow: 'var(--shadow-md)', border: '1px solid var(--line)' }}>
              <Art name="church" />
            </div>
            <h1 style={{ fontSize: 40, lineHeight: 1.02, marginTop: 22 }}>
              Faith that fits
              <br />
              your life.
            </h1>
            <p className="lead" style={{ marginTop: 12 }}>
              Nuru is a Catholic catechism for young disciples aged 8–18. Six levels of stories, Scripture and real life, following the
              Church’s calendar in Years A, B and C.
            </p>
            <div className="row wrap" style={{ gap: 8, marginTop: 16 }}>
              <span className="pill gold"><Icon name="star" size={12} strokeWidth={2.4} /> 30 lessons</span>
              <span className="pill sage"><Icon name="calendar" size={12} strokeWidth={2.4} /> Year A · B · C</span>
              <span className="pill plum"><Icon name="people" size={12} strokeWidth={2.4} /> Jumuiya · CMA · CWA</span>
            </div>
            <button className="btn btn-primary btn-block" style={{ marginTop: 24 }} onClick={() => setStep(1)}>
              Begin <Icon name="chevronRight" size={17} />
            </button>
            <p className="tiny muted" style={{ textAlign: 'center', marginTop: 14 }}>
              Works offline. No account needed. Your progress stays on your device.
            </p>
          </div>
        )}

        {step === 1 && (
          <div className="fade-in">
            <div className="eyebrow">Step 1 of 2</div>
            <h1 style={{ fontSize: 31, margin: '6px 0 8px' }}>What should we call you?</h1>
            <p className="small muted" style={{ marginBottom: 16 }}>Just your first name, or a nickname. It never leaves this phone.</p>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              maxLength={24}
              style={{
                width: '100%',
                padding: '15px 16px',
                borderRadius: 15,
                border: '1.5px solid var(--line)',
                background: '#fff',
                fontFamily: 'var(--font-body)',
                fontSize: 16,
                outline: 'none',
                color: 'var(--ink)',
              }}
            />
            <div className="eyebrow" style={{ marginTop: 26 }}>Step 2 of 2 · Your age</div>
            <div className="grid-2" style={{ marginTop: 10 }}>
              {AGES.map((a) => (
                <button
                  key={a.band}
                  onClick={() => setAge(a.band)}
                  className="card"
                  style={{
                    padding: '13px 14px',
                    textAlign: 'left',
                    borderColor: age === a.band ? 'var(--gold)' : 'var(--line)',
                    boxShadow: age === a.band ? '0 0 0 3px rgba(233,196,131,0.32)' : 'var(--shadow-sm)',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 17 }}>{a.band} yrs</div>
                  <div className="tiny muted" style={{ marginTop: 2 }}>{a.label}</div>
                </button>
              ))}
            </div>
            <div className="row" style={{ gap: 10, marginTop: 22 }}>
              <button className="btn btn-ghost" onClick={() => setStep(0)} aria-label="Back">
                <Icon name="arrowLeft" size={16} />
              </button>
              <button className="btn btn-primary grow" disabled={!age} onClick={finish}>
                Start my walk <Icon name="chevronRight" size={16} />
              </button>
            </div>
            <p className="tiny muted" style={{ marginTop: 12 }}>
              You can change your level any time in “My Walk”.
            </p>
          </div>
        )}
        </div>
      </div>

      {step === 0 && (
        <div className="row" style={{ gap: 7, justifyContent: 'center', color: 'var(--ink-3)', fontSize: 11 }}>
          <Icon name="heart" size={13} /> Built for parishes, jumuiya and families
        </div>
      )}
    </div>
  );
}
