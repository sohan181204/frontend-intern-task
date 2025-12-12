'use client';

import Image from 'next/image';

interface ResultScreenProps {
  score: number;
  displayScore: number;
  onRestart: () => void;
}

export default function ResultScreen({ score, displayScore, onRestart }: ResultScreenProps) {
  const getMessage = (value: number): string => {
    if (value === 100) return '🎉 Perfect Score!';
    if (value >= 80) return '🌟 Excellent Work!';
    if (value >= 60) return '👍 Good Job!';
    if (value >= 40) return '💪 Not Bad!';
    return '📚 Keep Practicing!';
  };

  return (
    <main className="result-screen">
      <div className="result-container">
        <div className="result-card">
          {/* Subtitle */}
          <div className="result-subtitle">Keep Learning!</div>

          {/* Title */}
          <h2 className="result-title">Your Final score is</h2>

          {/* Score Display */}
          <div className="result-score">{displayScore}%</div>

          {/* Message */}
          <div className="result-message">{getMessage(score)}</div>

          {/* Restart Button */}
          <button onClick={onRestart} className="result-button" aria-label="Restart quiz">
            <span className="result-button-text">Start Again</span>
          </button>

          {/* Paw Icon */}
          <div
            style={{
              position: 'absolute',
              width: '173px',
              height: '173px',
              bottom: '30px',
              left: '30px',
              zIndex: 10
            }}
            role="img"
            aria-label="Paw icon mascot"
          >
            <Image
              src="/images/paw-icon.gif"
              alt="Paw icon"
              width={173}
              height={173}
              unoptimized
              priority
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              loading="eager"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
