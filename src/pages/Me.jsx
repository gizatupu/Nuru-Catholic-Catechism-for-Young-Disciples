import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icons';
import { ProgressRing, SectionHead } from '../components/UI';
import { useStore } from '../lib/store';
import { BADGES } from '../data/badges';
import { ALL_LESSONS, LEVELS } from '../data/levels';
import { STORIES } from '../data/stories';

export default function Me() {
  const store = useStore();
  const { name, xp, rank, streak, badges, completedLessons, quizScores, savedVerses, prayersRead, daily, levelId, setProfile, reset, storiesRead = {} } = store;
  const [confirming, setConfirming] = useState(false);
  const isNative = typeof window !== 'undefined' && !!window.Capacitor?.isNativePlatform?.();

  const done = Object.keys(completedLessons).length;
  const perfect = Object.values(quizScores).filter((q) => q.correct === q.total).length;
  const prayers = Object.values(prayersRead).filter(Boolean).length;
  const dailies = Object.keys(daily).length;
  const storiesDone = Object.keys(storiesRead).length;
  const currentLevel = LEVELS.find((l) => l.id === levelId) || LEVELS[0];

  return (
    <div className="screen">
      <div className="hero" style={{ padding: '22px 20px' }}>
        <div className="row between" style={{ alignItems: 'flex-start' }}>
          <div>
            <div className="eyebrow" style={{ color: '#e9c483' }}>My walk</div>
            <h1 style={{ fontSize: 30, margin: '6px 0 4px' }}>{name || 'Friend'}</h1>
            <p className="small" style={{ color: 'rgba(248,241,227,0.8)' }}>{rank.name} · {currentLevel.name}</p>
          </div>
          <ProgressRing value={rank.progress} size={68} stroke={7} label={`${rank.index + 1}`} sub="rank" track="rgba(255,255,255,0.16)" color="#e9c483" />
        </div>

        <div className="row between" style={{ marginTop: 16 }}>
          <span className="tiny" style={{ color: 'rgba(248,241,227,0.7)' }}>
            {rank.next ? `${rank.toNext} XP to ${rank.next}` : 'Highest rank reached'}
          </span>
          <span className="pill dark">{xp} XP</span>
        </div>
        <div className="bar on-dark thin" style={{ marginTop: 7 }}>
          <i style={{ width: `${rank.progress * 100}%` }} />
        </div>
        <p className="tiny" style={{ color: 'rgba(248,241,227,0.62)', marginTop: 10, lineHeight: 1.5 }}>{rank.note}</p>
      </div>

      <div className="stats" style={{ marginTop: 14 }}>
        <div className="card" style={{ padding: 14 }}>
          <div className="row" style={{ gap: 9 }}>
            <Icon name="flame" size={18} style={{ color: 'var(--terra)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, lineHeight: 1 }}>{streak}</div>
              <div className="tiny muted">day streak</div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: 14 }}>
          <div className="row" style={{ gap: 9 }}>
            <Icon name="checkCircle" size={18} style={{ color: 'var(--sage)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, lineHeight: 1 }}>{done}/{ALL_LESSONS.length}</div>
              <div className="tiny muted">lessons</div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: 14 }}>
          <div className="row" style={{ gap: 9 }}>
            <Icon name="star" size={18} style={{ color: 'var(--gold)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, lineHeight: 1 }}>{perfect}</div>
              <div className="tiny muted">perfect quizzes</div>
            </div>
          </div>
        </div>
        <div className="card" style={{ padding: 14 }}>
          <div className="row" style={{ gap: 9 }}>
            <Icon name="hands" size={18} style={{ color: 'var(--plum)' }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 21, lineHeight: 1 }}>{prayers}</div>
              <div className="tiny muted">prayers prayed</div>
            </div>
          </div>
        </div>
      </div>

      <Link to="/stories" className="card" style={{ display: 'block', marginTop: 12 }}>
        <div className="row between">
          <div className="row" style={{ gap: 11 }}>
            <span className="lesson-link-icon">
              <Icon name="bookOpen" size={18} strokeWidth={2} />
            </span>
            <div>
              <b style={{ fontSize: 14 }}>Bible stories</b>
              <div className="tiny muted">
                {storiesDone} of {STORIES.length} explored
              </div>
            </div>
          </div>
          <Icon name="chevronRight" size={16} strokeWidth={2} />
        </div>
        <div className="bar thin" style={{ marginTop: 10 }}>
          <i style={{ width: `${Math.round((storiesDone / STORIES.length) * 100)}%` }} />
        </div>
      </Link>

      <SectionHead eyebrow={`${badges.length} of ${BADGES.length}`} title="Badges" sub="Earned by walking, not by winning." />
      <div className="badges">
        {BADGES.map((b) => {
          const has = badges.includes(b.id);
          return (
            <div key={b.id} className={`badge-tile${has ? '' : ' locked'}`} title={b.desc}>
              <span className="ico">
                <Icon name={b.icon} size={20} strokeWidth={2} />
              </span>
              <b>{b.name}</b>
              <span>{b.desc}</span>
            </div>
          );
        })}
      </div>

      <SectionHead eyebrow="Saved" title="Your Bible verses" sub={savedVerses.length ? 'Tap a verse to open its lesson.' : 'Save verses while you read lessons.'} />
      {savedVerses.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 22 }}>
          <Icon name="bookmark" size={22} style={{ color: 'var(--gold)', margin: '0 auto 8px' }} />
          <p className="small muted">No verses saved yet. Open a lesson and tap “Save verse”.</p>
          <Link to="/learn" className="btn btn-sm btn-gold" style={{ marginTop: 12 }}>Go to lessons</Link>
        </div>
      ) : (
        <div className="stack" style={{ gap: 9 }}>
          {savedVerses.slice(0, 8).map((v) => (
            <div key={v.ref} className="verse">
              <q>{v.text}</q>
              <cite>{v.ref}</cite>
            </div>
          ))}
        </div>
      )}

      <SectionHead eyebrow="Settings" title="Your path" />
      <div className="card">
        <p className="small" style={{ fontWeight: 700 }}>Level</p>
        <p className="tiny muted" style={{ marginTop: 2 }}>Change the level you are following. Your progress is kept.</p>
        <div className="row wrap" style={{ gap: 7, marginTop: 10 }}>
          {LEVELS.map((l) => (
            <button
              key={l.id}
              onClick={() => setProfile({ levelId: l.id })}
              className="pill"
              style={{
                background: levelId === l.id ? 'var(--indigo)' : 'var(--card)',
                color: levelId === l.id ? '#f8f1e3' : 'var(--ink-2)',
                borderColor: levelId === l.id ? 'var(--indigo)' : 'var(--line)',
                padding: '8px 11px',
              }}
            >
              {l.id}. {l.name}
            </button>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <p className="small" style={{ fontWeight: 700 }}>Name</p>
        <div className="row" style={{ gap: 8, marginTop: 8 }}>
          <input
            value={name}
            onChange={(e) => setProfile({ name: e.target.value.slice(0, 24) })}
            placeholder="Your name"
            style={{ flex: 1, padding: '10px 13px', borderRadius: 12, border: '1.5px solid var(--line)', fontFamily: 'var(--font-body)', fontSize: 14, background: '#fff', color: 'var(--ink)', outline: 'none' }}
          />
        </div>
      </div>

      <div className="card" style={{ marginTop: 12 }}>
        <p className="small" style={{ fontWeight: 700 }}>Daily challenges completed</p>
        <p className="tiny muted" style={{ marginTop: 2 }}>{dailies} day{dailies === 1 ? '' : 's'} of daily questions answered.</p>
      </div>

      {!isNative && (
        <>
          <SectionHead eyebrow="Android" title="Get the app" sub="Install Nuru on your phone and use it offline." />
          <div className="card dark">
            <div className="row between">
              <div style={{ maxWidth: 240 }}>
                <h3 style={{ fontSize: 19 }}>Nuru for Android</h3>
                <p className="small" style={{ color: 'rgba(248,241,227,0.75)', marginTop: 5 }}>
                  Version 1.0.0 · Android 6.0 and above · works without internet.
                </p>
              </div>
              <Icon name="download" size={26} style={{ color: '#e9c483' }} />
            </div>
            <a className="btn btn-gold btn-block" style={{ marginTop: 14 }} href="./nuru.apk" download>
              <Icon name="download" size={16} /> Download APK
            </a>
            <p className="tiny" style={{ color: 'rgba(248,241,227,0.6)', marginTop: 8 }}>
              On your phone you may need to allow “install from unknown sources” for your browser.
            </p>
          </div>
        </>
      )}

      <SectionHead eyebrow="About" title="About Nuru" />
      <div className="card">
        <p className="body-text">
          Nuru (“light” in Kiswahili) is a Catholic catechism app for young disciples aged 8–18. The lessons follow the Catechism of
          the Catholic Church, the Sunday Lectionary, and the tradition of the Church in East Africa, including the jumuiya, CMA and
          CWA.
        </p>
        <p className="body-text" style={{ marginTop: 8 }}>
          Scripture quotations are given in a plain modern English rendering for young readers. For the liturgy, always use the
          approved lectionary of your country’s bishops’ conference.
        </p>
        <div className="callout" style={{ marginTop: 12 }}>
          <strong>Not a replacement for your catechist.</strong> This app supports parish catechesis; it does not replace it. Ask your
          priest or catechist when something is unclear.
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        {!confirming ? (
          <button className="btn btn-ghost btn-block" onClick={() => setConfirming(true)} style={{ color: 'var(--terra)' }}>
            Reset all progress
          </button>
        ) : (
          <div className="card" style={{ borderColor: '#ecc7b9', background: '#fbeeea' }}>
            <p className="small" style={{ fontWeight: 700, color: '#7d3620' }}>Reset everything?</p>
            <p className="tiny" style={{ color: '#8b4a33', marginTop: 3 }}>This deletes your XP, badges, saved verses and progress on this device.</p>
            <div className="row" style={{ gap: 8, marginTop: 12 }}>
              <button className="btn btn-sm btn-ghost" onClick={() => setConfirming(false)}>Cancel</button>
              <button className="btn btn-sm btn-primary" onClick={reset}>Yes, reset</button>
            </div>
          </div>
        )}
      </div>

      <p className="tiny muted" style={{ textAlign: 'center', marginTop: 22, lineHeight: 1.6 }}>
        Nuru · Catholic Catechism for Young Disciples<br />
        Ad maiorem Dei gloriam
      </p>
    </div>
  );
}
