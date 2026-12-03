
'use client';

import React from 'react';

interface WordCounterProps {
  currentCount: number;
  minLimit: number;
  maxLimit: number;
}

export default function WordCounter({
  currentCount,
  minLimit,
  maxLimit,
}: WordCounterProps) {
  const percentage = Math.min(100, Math.round((currentCount / maxLimit) * 100));
  const isUnder = currentCount < minLimit;
  const isOver = currentCount > maxLimit;
  const isValid = !isUnder && !isOver;

  let progressColor = 'var(--gold-500)';
  if (isValid) progressColor = 'var(--teal-500)';
  if (isOver) progressColor = 'var(--danger-500)';

  return (
    <div style={{ marginTop: '0.4rem', marginBottom: '0.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.825rem', flexWrap: 'wrap', gap: '0.35rem' }}>
        <span style={{
          color: isOver ? 'var(--danger-500)' : isUnder ? 'var(--gold-500)' : 'var(--teal-500)',
          fontWeight: 600,
        }}>
          {currentCount} / {minLimit}–{maxLimit} words
        </span>
        <span style={{ color: 'var(--slate-400)', fontSize: '0.75rem' }}>
          {isUnder
            ? `${minLimit - currentCount} more words required`
            : isOver
              ? `${currentCount - maxLimit} words over limit`
              : 'Word limit satisfied'}
        </span>
      </div>

      <div style={{
        width: '100%',
        height: '4px',
        backgroundColor: 'var(--slate-200)',
        borderRadius: '2px',
        overflow: 'hidden',
        marginTop: '0.25rem',
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          backgroundColor: progressColor,
          transition: 'width 0.2s ease, background-color 0.2s ease',
        }} />
      </div>
    </div>
  );
}
