'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import ResultScreen from '@/components/ResultScreen';

interface Question {
  id: number;
  number: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    number: 1,
    question: 'What sound does a cat make?',
    options: ['Bhau-Bhau', 'Meow-Meow', 'Oink-Oink'],
    correctAnswer: 1
  },
  {
    id: 2,
    number: 2,
    question: 'What would you probably find in your fridge?',
    options: ['Shoes', 'Ice Cream', 'Books'],
    correctAnswer: 1
  },
  {
    id: 3,
    number: 3,
    question: 'What color are bananas?',
    options: ['Blue', 'Yellow', 'Red'],
    correctAnswer: 1
  },
  {
    id: 4,
    number: 4,
    question: 'How many stars are in the sky?',
    options: ['Two', 'Infinite', 'One Hundred'],
    correctAnswer: 1
  }
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<(number | null)[]>([
    null,
    null,
    null,
    null
  ]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [displayScore, setDisplayScore] = useState(0);

  const current = QUESTIONS[currentQuestion];
  const filledSegments = currentQuestion + 1;
  const isLastQuestion = currentQuestion === QUESTIONS.length - 1;

  const handleSelectOption = useCallback(
    (index: number) => {
      const newSelected = [...selectedOptions];
      newSelected[currentQuestion] = index;
      setSelectedOptions(newSelected);
    },
    [currentQuestion, selectedOptions]
  );

  const handleNext = useCallback(() => {
    setCurrentQuestion((prev) => (prev < QUESTIONS.length - 1 ? prev + 1 : prev));
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentQuestion((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  const handleSubmit = useCallback(() => {
    let correctCount = 0;
    selectedOptions.forEach((selected, idx) => {
      if (selected === QUESTIONS[idx].correctAnswer) {
        correctCount++;
      }
    });

    const finalScore = Math.round((correctCount / QUESTIONS.length) * 100);
    setScore(finalScore);
    setShowResult(true);
  }, [selectedOptions]);

  const handleRestart = useCallback(() => {
    setCurrentQuestion(0);
    setSelectedOptions([null, null, null, null]);
    setShowResult(false);
    setScore(0);
    setDisplayScore(0);
  }, []);

  useEffect(() => {
    if (showResult && displayScore < score) {
      const timer = setTimeout(() => {
        setDisplayScore((prev) => Math.min(prev + 1, score));
      }, 15);
      return () => clearTimeout(timer);
    }
  }, [displayScore, score, showResult]);

  if (showResult) {
    return <ResultScreen score={score} displayScore={displayScore} onRestart={handleRestart} />;
  }

  return (
    <main className="result-screen">
      <div className="quiz-container">
        <div className="quiz-card-inner">
          {/* Title */}
          <h1 className="quiz-title">Test Your Knowledge</h1>

          {/* Subtitle */}
          <div className="quiz-subtitle">Answer all questions to see your results</div>

          {/* Progress Bar */}
          <div className="progress-bar">
            <div className="progress-bar-container">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`progress-segment ${idx < filledSegments ? 'filled' : 'empty'}`}
                  role="progressbar"
                  aria-valuenow={filledSegments}
                  aria-valuemin={1}
                  aria-valuemax={4}
                />
              ))}
            </div>
          </div>

          {/* Question */}
          <div className="question-container">
            <p className="question-text">
              {current.number}. {current.question}
            </p>
          </div>

          {/* Options */}
          <div className="options-container">
            {current.options.map((option, idx) => (
              <button
                key={`${current.id}-${idx}`}
                onClick={() => handleSelectOption(idx)}
                className={`option-button ${
                  selectedOptions[currentQuestion] === idx ? 'selected' : ''
                }`}
                aria-pressed={selectedOptions[currentQuestion] === idx}
                aria-label={`Option: ${option}`}
              >
                <span className="option-text">{option}</span>
              </button>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="navigation-buttons">
            {isLastQuestion ? (
              <button
                onClick={handleSubmit}
                className="nav-button submit"
                aria-label="Submit quiz"
              >
                Submit
              </button>
            ) : (
              <>
                <button
                  onClick={handlePrev}
                  disabled={currentQuestion === 0}
                  className="nav-button"
                  aria-label="Previous question"
                  title="Previous question"
                >
                  ←
                </button>
                <button
                  onClick={handleNext}
                  className="nav-button"
                  aria-label="Next question"
                  title="Next question"
                >
                  →
                </button>
              </>
            )}
          </div>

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

          {/* Best of Luck Label */}
          <div className="paw-label">Best of Luck! 🐾</div>
        </div>
      </div>
    </main>
  );
}
