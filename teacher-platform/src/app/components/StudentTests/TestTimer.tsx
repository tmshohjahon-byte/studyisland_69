import { useEffect, useRef, useState } from 'react';

interface TestTimerProps {
  /** Fixed end time saved on the attempt. It gives the real time left after a reload. */
  deadlineAt: string;
  onExpire(): void;
}

/** Formats seconds as MM:SS. Minutes can be more than 60 for long tests. */
export function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
}

function secondsUntil(deadlineAt: string): number {
  const deadline = Date.parse(deadlineAt);
  if (Number.isNaN(deadline)) return 0;
  return Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
}

/**
 * Countdown for one timed attempt.
 * It warns during the last minute and calls onExpire once at zero.
 * This is a browser timer, not secure enforcement. A server must enforce time in a later phase.
 */
export function TestTimer({ deadlineAt, onExpire }: TestTimerProps) {
  const [remaining, setRemaining] = useState(() => secondsUntil(deadlineAt));
  const [expired, setExpired] = useState(false);
  const onExpireRef = useRef(onExpire);

  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    setRemaining(secondsUntil(deadlineAt));
    setExpired(false);
  }, [deadlineAt]);

  useEffect(() => {
    if (expired) return;
    function update() {
      const next = secondsUntil(deadlineAt);
      setRemaining(next);
      if (next <= 0) {
        setExpired(true);
        onExpireRef.current();
      }
    }
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [deadlineAt, expired]);

  const low = remaining > 0 && remaining <= 60;
  const timeUp = remaining <= 0;

  return (
    <div
      className={`student-timer${low ? ' low' : ''}${timeUp ? ' up' : ''}`}
      role="timer"
      data-testid="test-timer"
      data-remaining-seconds={remaining}
    >
      <span className="student-timer-label">{timeUp ? 'Time is up' : 'Time left'}</span>
      <strong className="student-timer-value" data-testid="test-timer-value">
        {formatTimer(remaining)}
      </strong>
      {(low || timeUp) && (
        <span className="student-timer-warning" data-testid="test-timer-warning">
          {timeUp ? 'Submitting your test...' : 'Less than one minute left'}
        </span>
      )}
    </div>
  );
}
