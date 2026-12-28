import { useMemo, useState } from 'react';
import {
  DIFFICULTY_LABEL,
  TOPIC_OPTIONS,
  topicLabel,
  type Question,
} from '@/core/questions/schema';
import {
  DEFAULT_QUESTION_SELECTOR_FILTERS,
  QUESTION_SELECTOR_ALL_SUBJECTS,
  QUESTION_SELECTOR_ALL_TYPES,
  QUESTION_TYPE_LABEL,
  SELECTABLE_QUESTION_TYPES,
  filterSelectableQuestions,
  hasActiveQuestionSelectorFilters,
  type QuestionSelectorFilters,
} from '@/core/tests/testQuestions';
import { Icon } from '@/app/components/Icon';

interface QuestionSelectorProps {
  /** Questions from the shared Question Bank. The selector never edits them. */
  questions: Question[];
  selectedIds: readonly string[];
  onAdd(questionId: string): void;
}

/** Search, filter and add existing Question Bank questions to the draft test. */
export function QuestionSelector({ questions, selectedIds, onAdd }: QuestionSelectorProps) {
  const [filters, setFilters] = useState<QuestionSelectorFilters>(DEFAULT_QUESTION_SELECTOR_FILTERS);
  const shown = useMemo(() => filterSelectableQuestions(questions, filters), [questions, filters]);
  const filtersActive = hasActiveQuestionSelectorFilters(filters);

  // Include any saved topic that is outside the standard subject choices.
  const subjectChoices = useMemo(() => {
    const choices = new Map<string, string>(TOPIC_OPTIONS.map((topic) => [topic.id, topic.name]));
    for (const question of questions) {
      if (!choices.has(question.topic)) choices.set(question.topic, topicLabel(question.topic));
    }
    return [...choices.entries()].map(([id, name]) => ({ id, name }));
  }, [questions]);

  function updateFilters(patch: Partial<QuestionSelectorFilters>) {
    setFilters((prev) => ({ ...prev, ...patch }));
  }

  return (
    <div className="question-selector" data-testid="question-selector">
      <div className="question-selector-head">
        <div>
          <h3 className="builder-title">Available questions</h3>
          <p className="selector-count" data-testid="question-selector-count" aria-live="polite">
            {shown.length} of {questions.length} questions shown
          </p>
        </div>
        <span className="chip chip-muted">{selectedIds.length} selected</span>
      </div>

      <div className="question-selector-filters" role="search" aria-label="Filter available questions">
        <label className="field field-search">
          <span><Icon name="search" /> Search</span>
          <input
            type="search"
            value={filters.search}
            onChange={(event) => updateFilters({ search: event.target.value })}
            onKeyDown={(event) => {
              // Enter in the search field should not submit the test form.
              if (event.key === 'Enter') event.preventDefault();
            }}
            placeholder="Question text or ID"
            data-testid="question-selector-search"
          />
        </label>
        <label className="field">
          <span>Subject</span>
          <select
            value={filters.subject}
            onChange={(event) => updateFilters({ subject: event.target.value })}
            data-testid="question-selector-subject"
          >
            <option value={QUESTION_SELECTOR_ALL_SUBJECTS}>All subjects</option>
            {subjectChoices.map((subject) => (
              <option key={subject.id} value={subject.id}>{subject.name}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Type</span>
          <select
            value={filters.type}
            onChange={(event) => updateFilters({ type: event.target.value })}
            data-testid="question-selector-type"
          >
            <option value={QUESTION_SELECTOR_ALL_TYPES}>All types</option>
            {SELECTABLE_QUESTION_TYPES.map((type) => (
              <option key={type} value={type}>{QUESTION_TYPE_LABEL[type]}</option>
            ))}
          </select>
        </label>
        {filtersActive && (
          <button
            type="button"
            className="btn btn-ghost btn-small selector-clear"
            onClick={() => setFilters(DEFAULT_QUESTION_SELECTOR_FILTERS)}
            data-testid="question-selector-clear"
          >
            <Icon name="close" /> Clear filters
          </button>
        )}
      </div>

      {shown.length === 0 ? (
        <div className="selected-empty" data-testid="question-selector-empty">
          {questions.length === 0
            ? 'The Question Bank is empty. Add questions in the Question Bank tab first.'
            : 'No questions match these filters. Change the search or clear the filters.'}
        </div>
      ) : (
        <ul className="question-selector-list" aria-label="Available questions">
          {shown.map((question) => {
            const selected = selectedIds.includes(question.id);
            return (
              <li
                key={question.id}
                className={`question-option${selected ? ' selected' : ''}`}
                data-testid={`question-option-${question.id}`}
              >
                <div className="question-option-top">
                  <div className="chip-row">
                    <span className="chip chip-id">{question.id}</span>
                    <span className="chip chip-topic">{topicLabel(question.topic)}</span>
                    <span className="chip chip-muted">{QUESTION_TYPE_LABEL[question.type]}</span>
                  </div>
                  <span className="question-option-difficulty">{DIFFICULTY_LABEL[question.difficulty]}</span>
                </div>
                <p className="question-option-text">{question.text}</p>
                <div className="question-option-foot">
                  <span className="question-option-answer">
                    Answer: {question.choices[question.answer] ?? 'Not set'}
                  </span>
                  <button
                    type="button"
                    className={`btn btn-small ${selected ? 'btn-ghost' : 'btn-primary'}`}
                    disabled={selected}
                    onClick={() => onAdd(question.id)}
                    data-testid={`question-add-${question.id}`}
                  >
                    <Icon name={selected ? 'ready' : 'add'} /> {selected ? 'Added' : 'Add'}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
