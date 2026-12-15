import { useMemo, useState } from 'react';
import Icon from './Icons';

const LETTERS = ['A', 'B', 'C', 'D'];

export default function Quiz({ questions, onComplete, passMark = 0.7 }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const q = questions[idx];
  const total = questions.length;
  const correct = answers.filter(Boolean).length;

  const result = useMemo(() => {
    const pct = correct / total;
    if (pct === 1) return { title: 'Perfect score!', sub: 'You have understood this well. Thanks be to God.', icon: 'trophy' };
    if (pct >= passMark) return { title: 'Well done!', sub: 'A solid understanding. Review the ones you missed and try again.', icon: 'star' };
    return { title: 'Keep going', sub: 'Read the lesson again slowly, then try the quiz once more.', icon: 'bookOpen' };
  }, [correct, total, passMark]);

  function choose(i) {
    if (picked !== null) return;
    setPicked(i);
    setAnswers((a) => [...a, i === q.answer]);
  }

  function next() {
    if (idx + 1 < total) {
      setIdx(idx + 1);
      setPicked(null);
    } else {
      setDone(true);
      const finalScore = answers.filter(Boolean).length;
      onComplete?.(finalScore, total);
    }
  }

  function restart() {
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
  }

  if (done) {
    return (
      <div className="card fade-in" style={{ textAlign: 'center', padding: '26px 20px' }}>
        <div
          style={{
            width: 66,
            height: 66,
            borderRadius: '50%',
            margin: '0 auto 12px',
            display: 'grid',
            placeItems: 'center',
            background: 'radial-gradient(circle at 32% 28%, #fbe9c5, #e8c07c)',
            color: '#7a5117',
          }}
        >
          <Icon name={result.icon} size={30} strokeWidth={1.8} />
        </div>
        <h3 style={{ fontSize: 22 }}>{result.title}</h3>
        <p className="small muted" style={{ marginTop: 6 }}>{result.sub}</p>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 40, margin: '14px 0 2px', color: 'var(--indigo)' }}>
          {correct}/{total}
        </div>
        <p className="tiny muted">correct answers</p>
        <div className="bar" style={{ margin: '16px 0 18px' }}>
          <i style={{ width: `${(correct / total) * 100}%` }} />
        </div>
        <button className="btn btn-primary btn-block" onClick={restart}>
          <Icon name="refresh" size={16} /> Try again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="row between" style={{ marginBottom: 12 }}>
        <span className="pill gold">
          Question {idx + 1} of {total}
        </span>
        <span className="row" style={{ gap: 5 }}>
          {questions.map((_, i) => (
            <span
              key={i}
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: i < answers.length ? (answers[i] ? 'var(--sage)' : 'var(--terra)') : 'var(--line)',
              }}
            />
          ))}
        </span>
      </div>

      <h3 className="quiz-q">{q.q}</h3>

      {q.options.map((opt, i) => {
        let cls = 'opt';
        if (picked !== null) {
          if (i === q.answer) cls += ' correct';
          else if (i === picked) cls += ' wrong';
          else cls += ' dim';
        }
        return (
          <button key={i} className={cls} onClick={() => choose(i)} disabled={picked !== null}>
            <span className="key">{LETTERS[i]}</span>
            <span className="grow">{opt}</span>
            {picked !== null && i === q.answer && <Icon name="check" size={17} strokeWidth={2.4} />}
            {picked !== null && i === picked && i !== q.answer && <Icon name="close" size={16} strokeWidth={2.4} />}
          </button>
        );
      })}

      {picked !== null && (
        <>
          <div className={`quiz-why${picked === q.answer ? '' : ' bad'}`}>
            <strong>{picked === q.answer ? 'Correct. ' : 'Not quite. '}</strong>
            {q.why}
          </div>
          <button className="btn btn-indigo btn-block" style={{ marginTop: 14 }} onClick={next}>
            {idx + 1 === total ? 'See my result' : 'Next question'}
            <Icon name="chevronRight" size={16} />
          </button>
        </>
      )}
    </div>
  );
}
