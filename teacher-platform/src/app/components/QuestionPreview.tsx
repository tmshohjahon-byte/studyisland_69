import { useState } from 'react';
import { DIFFICULTY_LABEL, topicLabel, type Question } from '@/core/questions/schema';

interface QuestionPreviewProps {
  question: Question;
  onClose(): void;
}

/** Student-style preview of one question. It does not change the bank. */
export function QuestionPreview({ question, onClose }: QuestionPreviewProps) {
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  const correct = chosen === question.answer;

  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label="Question preview" data-testid="preview-modal">
      <div className="modal-card preview-card">
        <div className="modal-head">
          <div>
            <h2 className="modal-title">Preview: {question.id}</h2>
            <p className="modal-sub">This is how the question looks to a student. Answers are not saved.</p>
          </div>
          <button type="button" className="btn btn-ghost btn-small" onClick={onClose} data-testid="preview-close">
            Close
          </button>
        </div>
        <div className="modal-body">
          <div className="chip-row">
            <span className="chip chip-topic">{topicLabel(question.topic)}</span>
            <span className={`chip chip-${question.difficulty}`}>{DIFFICULTY_LABEL[question.difficulty]}</span>
            <span className="chip chip-muted">{question.type === 'true-false' ? 'True / false' : 'Multiple choice'}</span>
          </div>
          <h3 className="preview-question">{question.text}</h3>
          <div className="preview-choices">
            {question.choices.map((choice, index) => {
              let className = 'preview-choice';
              if (answered && index === question.answer) className += ' correct';
              else if (answered && index === chosen) className += ' wrong';
              return (
                <button
                  key={index}
                  type="button"
                  className={className}
                  disabled={answered}
                  onClick={() => setChosen(index)}
                  data-testid={`preview-choice-${index}`}
                >
                  <span className="preview-key">{index + 1}</span>
                  <span>{choice}</span>
                </button>
              );
            })}
          </div>
          {answered && (
            <div className={`preview-feedback ${correct ? 'good' : 'bad'}`} data-testid="preview-feedback" role="status">
              <p className="preview-feedback-title">
                {correct ? 'Correct!' : `The correct answer is: ${question.choices[question.answer]}`}
              </p>
              <p className="preview-feedback-why">
                {question.why.trim() === '' ? 'No explanation was written for this question yet.' : question.why}
              </p>
            </div>
          )}
          {!answered && <p className="hint-line">Pick an answer to check the feedback and explanation.</p>}
        </div>
      </div>
    </div>
  );
}
