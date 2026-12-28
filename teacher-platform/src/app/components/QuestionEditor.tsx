import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { QuestionInput } from '@/core/questions/actions';
import {
  DIFFICULTIES,
  DIFFICULTY_LABEL,
  TOPIC_OPTIONS,
  type Difficulty,
  type Question,
  type QuestionType,
} from '@/core/questions/schema';

interface QuestionEditorProps {
  mode: 'add' | 'edit';
  initial: Question | null;
  suggestedId: (topic: string) => string;
  /** Returns a list of problems, or an empty list when the question was saved. */
  onSubmit(input: QuestionInput): string[];
  onCancel(): void;
}

/** Modal form that adds or edits one question. All checks run on save. */
export function QuestionEditor({ mode, initial, suggestedId, onSubmit, onCancel }: QuestionEditorProps) {
  const [topic, setTopic] = useState(initial?.topic ?? 'math');
  const [type, setType] = useState<QuestionType>(initial?.type === 'true-false' ? 'true-false' : 'multiple-choice');
  const [difficulty, setDifficulty] = useState<Difficulty>(initial?.difficulty ?? 'easy');
  const [text, setText] = useState(initial?.text ?? '');
  const [choices, setChoices] = useState<string[]>(initial ? [...initial.choices] : ['', '', '', '']);
  const [answer, setAnswer] = useState(initial?.answer ?? 0);
  const [why, setWhy] = useState(initial?.why ?? '');
  const [source, setSource] = useState(initial?.source ?? '');
  const [errors, setErrors] = useState<string[]>([]);
  const modalBodyRef = useRef<HTMLDivElement>(null);

  // The form scrolls on small screens. A failed save must still show its message first.
  useEffect(() => {
    if (errors.length > 0) modalBodyRef.current?.scrollTo({ top: 0 });
  }, [errors]);

  const isTrueFalse = type === 'true-false';
  const shownChoices = isTrueFalse ? ['True', 'False'] : choices;
  const idText = mode === 'add' ? suggestedId(topic) : initial?.id ?? '';

  function changeType(next: QuestionType) {
    setType(next);
    setErrors([]);
    if (next === 'true-false') {
      if (answer > 1) setAnswer(0);
    } else if (choices.length === 2 && choices[0] === 'True' && choices[1] === 'False') {
      setChoices(['', '', '', '']);
      setAnswer(0);
    }
  }

  function setChoice(index: number, value: string) {
    setChoices((prev) => prev.map((choice, i) => (i === index ? value : choice)));
  }

  function addChoice() {
    if (choices.length < 6) setChoices((prev) => [...prev, '']);
  }

  function removeChoice(index: number) {
    if (choices.length <= 2) return;
    setChoices((prev) => prev.filter((_, i) => i !== index));
    setAnswer((prev) => (prev === index ? 0 : prev > index ? prev - 1 : prev));
  }

  function clearStaleErrors() {
    if (errors.length > 0) setErrors([]);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input: QuestionInput = {
      ...(initial ? { id: initial.id } : {}),
      topic,
      type,
      difficulty,
      text,
      choices: isTrueFalse ? ['True', 'False'] : choices,
      answer,
      why,
      source,
    };
    const nextErrors = onSubmit(input);
    setErrors(nextErrors);
  }

  return (
    <div className="modal-layer" role="dialog" aria-modal="true" aria-label="Question editor" data-testid="editor-modal">
      <form className="modal-card editor-card" onSubmit={handleSubmit} onChange={clearStaleErrors} noValidate>
        <div className="modal-head">
          <div>
            <h2 className="modal-title" data-testid="editor-title">
              {mode === 'add' ? 'Add question' : `Edit ${initial?.id ?? ''}`}
            </h2>
            <p className="modal-sub">
              {mode === 'add'
                ? `Id: ${idText}. New questions get an id from their topic.`
                : `Id: ${idText}. The id stays the same when you save.`}
            </p>
          </div>
        </div>
        <div className="modal-body" ref={modalBodyRef}>
          {errors.length > 0 && (
            <div className="form-errors" role="alert" data-testid="editor-errors">
              <p>Please fix this before saving:</p>
              <ul>
                {errors.map((error, index) => (
                  <li key={index}>{error}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="form-grid">
            <label className="field">
              <span>Topic</span>
              <select value={topic} onChange={(event) => setTopic(event.target.value)} data-testid="editor-topic">
                {TOPIC_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Difficulty</span>
              <select
                value={difficulty}
                onChange={(event) => setDifficulty(event.target.value as Difficulty)}
                data-testid="editor-difficulty"
              >
                {DIFFICULTIES.map((option) => (
                  <option key={option} value={option}>
                    {DIFFICULTY_LABEL[option]}
                  </option>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Question type</span>
              <select
                value={type}
                onChange={(event) => changeType(event.target.value as QuestionType)}
                data-testid="editor-type"
              >
                <option value="multiple-choice">Multiple choice</option>
                <option value="true-false">True / false</option>
              </select>
            </label>
            <label className="field">
              <span>Source (optional)</span>
              <input
                type="text"
                value={source}
                onChange={(event) => setSource(event.target.value)}
                placeholder="e.g. Unit 3 quiz"
                data-testid="editor-source"
              />
            </label>
          </div>

          <label className="field">
            <span>Question</span>
            <textarea
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={2}
              placeholder="Type the question here"
              data-testid="editor-text"
            />
          </label>

          <fieldset className="choices-field">
            <legend>
              {isTrueFalse
                ? 'Answer choices (True / False — pick the correct one)'
                : `Answer choices (${choices.length} of 6 — pick the correct one)`}
            </legend>
            <p className="field-hint" data-testid="editor-choice-hint">
              Use 2 to 6 different choices. Select the circle next to the correct answer.
            </p>
            {shownChoices.map((choice, index) => (
              <div className="choice-row" key={index}>
                <input
                  type="radio"
                  name="editor-answer"
                  className="answer-radio"
                  checked={answer === index}
                  onChange={() => setAnswer(index)}
                  aria-label={`Choice ${index + 1} is correct`}
                  data-testid={`editor-answer-${index}`}
                />
                <input
                  type="text"
                  className="choice-input"
                  value={isTrueFalse ? shownChoices[index] : choice}
                  disabled={isTrueFalse}
                  onChange={(event) => setChoice(index, event.target.value)}
                  placeholder={`Choice ${index + 1}`}
                  data-testid={`editor-choice-${index}`}
                />
                {!isTrueFalse && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-small"
                    onClick={() => removeChoice(index)}
                    disabled={choices.length <= 2}
                    aria-label={`Remove choice ${index + 1}`}
                    data-testid={`editor-remove-choice-${index}`}
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            {!isTrueFalse && choices.length < 6 && (
              <button type="button" className="btn btn-ghost btn-small" onClick={addChoice} data-testid="editor-add-choice">
                Add choice
              </button>
            )}
          </fieldset>

          <label className="field">
            <span>Explanation (shown after the student answers)</span>
            <textarea
              value={why}
              onChange={(event) => setWhy(event.target.value)}
              rows={3}
              placeholder="Why is the answer correct?"
              data-testid="editor-why"
            />
          </label>
        </div>
        <div className="modal-foot">
          <button type="button" className="btn btn-ghost" onClick={onCancel} data-testid="editor-cancel">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" data-testid="editor-save">
            {mode === 'add' ? 'Add question' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  );
}
