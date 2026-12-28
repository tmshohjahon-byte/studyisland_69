import {
  DIFFICULTY_LABEL,
  QUESTION_TYPE_LABEL,
  isReady,
  topicLabel,
  type Question,
} from '@/core/questions/schema';
import { Icon } from '@/app/components/Icon';

interface QuestionCardProps {
  question: Question;
  onPreview(question: Question): void;
  onEdit(question: Question): void;
  onDelete(question: Question): void;
}

/** One question in the bank. Every label comes from the saved question record. */
export function QuestionCard({ question, onPreview, onEdit, onDelete }: QuestionCardProps) {
  const ready = isReady(question);
  const optionCount = question.choices.length;

  return (
    <li className="question-card" data-testid={`question-row-${question.id}`}>
      <div className="question-top">
        <div className="chip-row">
          <span className="chip chip-id">{question.id}</span>
          <span className="chip chip-topic" data-testid={`question-topic-${question.id}`}>
            {topicLabel(question.topic)}
          </span>
          <span className="chip chip-muted" data-testid={`question-type-${question.id}`}>
            {QUESTION_TYPE_LABEL[question.type]}
          </span>
          <span className={`chip chip-${question.difficulty}`} data-testid={`question-difficulty-${question.id}`}>
            {DIFFICULTY_LABEL[question.difficulty]}
          </span>
          <span className="chip chip-muted" data-testid={`question-options-${question.id}`}>
            {optionCount} answer {optionCount === 1 ? 'option' : 'options'}
          </span>
          <span className={`chip ${ready ? 'chip-ready' : 'chip-warn'}`}>
            {ready ? 'Ready' : 'Needs explanation'}
          </span>
        </div>
        <div className="question-actions">
          <button
            type="button"
            className="btn btn-ghost btn-small"
            onClick={() => onPreview(question)}
            data-testid={`q-preview-${question.id}`}
          >
            <Icon name="preview" /> Preview
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-small"
            onClick={() => onEdit(question)}
            data-testid={`q-edit-${question.id}`}
          >
            <Icon name="edit" /> Edit
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-small btn-ghost-danger"
            onClick={() => onDelete(question)}
            data-testid={`q-delete-${question.id}`}
          >
            <Icon name="delete" /> Delete
          </button>
        </div>
      </div>
      <p className="question-text">{question.text}</p>
      <ul className="answer-list">
        {question.choices.map((choice, index) => (
          <li key={index} className={index === question.answer ? 'answer right' : 'answer'}>
            {choice}
            {index === question.answer && <span className="answer-flag"> · correct</span>}
          </li>
        ))}
      </ul>
      {question.why.trim() !== '' ? (
        <p className="question-why">
          <strong>Why:</strong> {question.why}
        </p>
      ) : (
        <p className="question-why missing">No explanation yet. Edit this question to add one.</p>
      )}
      {question.source && <p className="question-source">Source: {question.source}</p>}
    </li>
  );
}
