import { useEffect, useMemo, useState } from 'react';
import type { SchoolClass } from '@/core/classes/schoolClass';
import {
  approveTeacherTest,
  createTeacherTest,
  deleteTeacherTest,
  extractUpload,
  listTeacherTests,
  publishTeacherTest,
  syncTeacherClasses,
  unpublishTeacherTest,
  updateTeacherTest,
} from '@/core/english/api';
import { generateVocabularyQuestions } from '@/core/english/generators';
import { generateFillBlankQuestions, generateGrammarQuestions } from '@/core/english/grammarTemplates';
import { GRAMMAR_RULE_BY_TOPIC } from '@/core/english/grammarRules';
import { dedupeQuestions, validateQuestionInput, validateTestInput } from '@/core/english/questionValidation';
import {
  DIFFICULTY_LABEL,
  ENGLISH_CATEGORIES,
  ENGLISH_TOPICS,
  ENGLISH_TOPIC_BY_ID,
  QUESTION_TYPES,
  QUESTION_TYPE_LABEL,
  topicsInCategory,
} from '@/core/english/topics';
import type {
  EnglishDifficulty,
  EnglishQuestionInput,
  EnglishTest,
  ExtractResult,
  QuestionType,
  TeacherClass,
} from '@/core/english/types';
import { Icon } from '@/app/components/Icon';
import { EnglishStudents } from '@/app/components/EnglishStudents';

interface DraftTest {
  id: string | null;
  title: string;
  description: string;
  instructions: string;
  topicId: string;
  difficulty: EnglishDifficulty;
  classId: string;
  questions: EnglishQuestionInput[];
}

const STATUS_LABEL: Record<EnglishTest['status'], string> = {
  draft: 'Draft · needs review',
  approved: 'Approved · ready to publish',
  published: 'Published · students can see it',
};

function blankDraft(classId: string): DraftTest {
  return {
    id: null,
    title: '',
    description: '',
    instructions: '',
    topicId: ENGLISH_TOPICS[0]!.id,
    difficulty: 'easy',
    classId,
    questions: [],
  };
}

function draftFromTest(test: EnglishTest): DraftTest {
  return {
    id: test.id,
    title: test.title,
    description: test.description,
    instructions: test.instructions,
    topicId: test.topicId,
    difficulty: test.difficulty,
    classId: test.classId ?? '',
    questions: test.questions.map((question) => ({ ...question, choices: [...question.choices] })),
  };
}

interface QuestionBuilderState {
  id: string | null;
  type: QuestionType;
  text: string;
  choices: string[];
  answer: number;
  explanation: string;
  difficulty: EnglishDifficulty;
}

function blankBuilder(type: QuestionType = 'multiple-choice'): QuestionBuilderState {
  return {
    id: null,
    type,
    text: '',
    choices: type === 'true-false' ? ['True', 'False'] : ['', '', '', ''],
    answer: 0,
    explanation: '',
    difficulty: 'easy',
  };
}

function errorText(error: unknown): string[] {
  if (error && typeof error === 'object' && 'errors' in error && Array.isArray((error as { errors: unknown }).errors)) {
    return (error as { errors: string[] }).errors;
  }
  return [error instanceof Error ? error.message : 'Something went wrong.'];
}

interface PreviewProps {
  title: string;
  description: string;
  topicId: string;
  difficulty: EnglishDifficulty;
  questions: EnglishQuestionInput[];
  onClose(): void;
}

function TestPreviewModal({ title, description, topicId, difficulty, questions, onClose }: PreviewProps) {
  return (
    <div className="modal-layer english-preview-layer" role="dialog" aria-modal="true" data-testid="english-preview-modal">
      <div className="modal-card english-preview-card">
        <div className="modal-head">
          <div>
            <h3 className="modal-title">Preview: {title.trim() || 'Untitled test'}</h3>
            <p className="modal-sub">Check the questions, correct answers and explanations before approval.</p>
          </div>
          <button type="button" className="btn btn-ghost btn-small" onClick={onClose} data-testid="english-preview-close">
            Close
          </button>
        </div>
        <div className="modal-body english-preview-body">
          <div className="english-preview-meta">
            <span className="chip">{ENGLISH_TOPIC_BY_ID[topicId]?.title ?? topicId}</span>
            <span className="chip">{DIFFICULTY_LABEL[difficulty]}</span>
            <span className="chip">{questions.length} questions</span>
          </div>
          {description.trim() && <p className="english-muted">{description}</p>}
          {questions.length === 0 ? (
            <p className="english-empty">No questions added yet.</p>
          ) : (
            <ol className="english-preview-list">
              {questions.map((question, index) => (
                <li key={`${question.id ?? 'q'}-${index}`} className="english-preview-question" data-testid={`english-preview-question-${index}`}>
                  <div className="english-preview-qhead">
                    <strong>Question {index + 1}</strong>
                    <span className="chip">{QUESTION_TYPE_LABEL[question.type]}</span>
                  </div>
                  <p className="english-preview-text">{question.text}</p>
                  <ul className="english-preview-choices">
                    {question.choices.map((choice, choiceIndex) => (
                      <li key={choiceIndex} className={choiceIndex === question.answer ? 'correct' : ''}>
                        <span>{String.fromCharCode(65 + choiceIndex)}. {choice}</span>
                        {choiceIndex === question.answer && <span className="english-correct-mark">Correct</span>}
                      </li>
                    ))}
                  </ul>
                  <p className="english-preview-explanation"><strong>Explanation:</strong> {question.explanation}</p>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    </div>
  );
}

export function EnglishTests({ classes }: { classes: SchoolClass[] }) {
  const [serverClasses, setServerClasses] = useState<TeacherClass[]>([]);
  const [tests, setTests] = useState<EnglishTest[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{ text: string; tone: 'good' | 'bad' | 'info' } | null>(null);
  const [draft, setDraft] = useState<DraftTest | null>(null);
  const [formErrors, setFormErrors] = useState<string[]>([]);
  const [builder, setBuilder] = useState<QuestionBuilderState>(blankBuilder());
  const [builderErrors, setBuilderErrors] = useState<string[]>([]);
  const [vocabText, setVocabText] = useState('Achieve — Erishmoq\nImprove — Yaxshilamoq\nKnowledge — Bilim\nConfident — Ishonchli');
  const [vocabTopic, setVocabTopic] = useState('vocab-everyday');
  const [grammarTopic, setGrammarTopic] = useState('grammar-present-simple');
  const [grammarFillTopic, setGrammarFillTopic] = useState('grammar-present-simple');
  const [generatorMessage, setGeneratorMessage] = useState<string[]>([]);
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [extraction, setExtraction] = useState<ExtractResult | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [preview, setPreview] = useState<{ title: string; description: string; topicId: string; difficulty: EnglishDifficulty; questions: EnglishQuestionInput[] } | null>(null);
  const [pendingDelete, setPendingDelete] = useState<EnglishTest | null>(null);

  async function refresh() {
    setLoading(true);
    try {
      await syncTeacherClasses(classes);
      const data = await listTeacherTests();
      setServerClasses(data.classes);
      setTests(data.tests);
    } catch (error) {
      setNotice({ text: errorText(error).join(' '), tone: 'bad' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
    // Re-sync when the workspace opens with the current class list.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const topicIds = useMemo(() => ENGLISH_TOPICS.map((topic) => topic.id), []);
  const classIds = useMemo(() => serverClasses.map((item) => item.id), [serverClasses]);
  const vocabTopics = useMemo(() => topicsInCategory('vocabulary'), []);

  async function runAction(action: () => Promise<void>, successText: string) {
    setBusy(true);
    setNotice(null);
    try {
      await action();
      setNotice({ text: successText, tone: 'good' });
    } catch (error) {
      setNotice({ text: errorText(error).join(' '), tone: 'bad' });
    } finally {
      setBusy(false);
    }
  }

  function replaceTest(updated: EnglishTest, successText: string) {
    setTests((current) => {
      const exists = current.some((item) => item.id === updated.id);
      return exists ? current.map((item) => (item.id === updated.id ? updated : item)) : [updated, ...current];
    });
    setNotice({ text: successText, tone: 'good' });
  }

  function handleApprove(test: EnglishTest) {
    void runAction(async () => replaceTest(await approveTeacherTest(test.id), `Approved "${test.title}". Now publish it to students.`), '');
  }
  function handlePublish(test: EnglishTest) {
    void runAction(async () => replaceTest(await publishTeacherTest(test.id), `Published "${test.title}". Students in ${test.className ?? 'the class'} can now see it.`), '');
  }
  function handleUnpublish(test: EnglishTest) {
    void runAction(async () => replaceTest(await unpublishTeacherTest(test.id), `Unpublished "${test.title}". It is a draft again and hidden from students.`), '');
  }

  async function confirmDelete() {
    if (!pendingDelete) return;
    const target = pendingDelete;
    setPendingDelete(null);
    setBusy(true);
    try {
      await deleteTeacherTest(target.id);
      setTests((current) => current.filter((item) => item.id !== target.id));
      setNotice({ text: `Deleted "${target.title}".`, tone: 'good' });
    } catch (error) {
      setNotice({ text: errorText(error).join(' '), tone: 'bad' });
    } finally {
      setBusy(false);
    }
  }

  function openNewDraft() {
    setDraft(blankDraft(serverClasses[0]?.id ?? ''));
    setBuilder(blankBuilder());
    setBuilderErrors([]);
    setFormErrors([]);
    setGeneratorMessage([]);
    setExtraction(null);
    setUploadFile(null);
    setExtractedText('');
    setNotice(null);
  }

  function openEditDraft(test: EnglishTest) {
    setDraft(draftFromTest(test));
    setBuilder(blankBuilder());
    setBuilderErrors([]);
    setFormErrors([]);
    setGeneratorMessage([]);
    setExtraction(null);
    setUploadFile(null);
    setExtractedText('');
    setNotice(null);
  }

  function setDraftField<K extends keyof DraftTest>(key: K, value: DraftTest[K]) {
    setDraft((current) => (current ? { ...current, [key]: value } : current));
  }

  function changeBuilderType(type: QuestionType) {
    setBuilder((current) => {
      if (type === 'true-false') return { ...current, type, choices: ['True', 'False'], answer: 0 };
      const choices = current.type === 'true-false' || current.choices.length < 2 ? ['', '', '', ''] : current.choices;
      return { ...current, type, choices, answer: Math.min(current.answer, choices.length - 1) };
    });
    setBuilderErrors([]);
  }

  function addOrUpdateBuilderQuestion() {
    if (!draft) return;
    const candidate: EnglishQuestionInput = {
      id: builder.id ?? `q-${Date.now().toString(36)}-${draft.questions.length + 1}`,
      type: builder.type,
      text: builder.text.trim(),
      choices: builder.type === 'true-false' ? ['True', 'False'] : builder.choices.map((choice) => choice.trim()),
      answer: builder.answer,
      explanation: builder.explanation.trim(),
      difficulty: builder.difficulty,
      topicId: draft.topicId,
    };
    const errors = validateQuestionInput(candidate, draft.questions.length);
    const duplicate = draft.questions.some(
      (question) => question.id !== candidate.id && question.text.replace(/\s+/g, ' ').trim().toLowerCase() === candidate.text.replace(/\s+/g, ' ').trim().toLowerCase(),
    );
    if (duplicate) errors.push('This question text is already in the test.');
    if (errors.length > 0) {
      setBuilderErrors(errors);
      return;
    }
    setDraft((current) => {
      if (!current) return current;
      const exists = current.questions.some((question) => question.id === candidate.id);
      return {
        ...current,
        questions: exists ? current.questions.map((question) => (question.id === candidate.id ? candidate : question)) : [...current.questions, candidate],
      };
    });
    setBuilder(blankBuilder(builder.type));
    setBuilderErrors([]);
  }

  function editQuestion(index: number) {
    if (!draft) return;
    const question = draft.questions[index];
    if (!question) return;
    setBuilder({
      id: question.id ?? null,
      type: question.type,
      text: question.text,
      choices: [...question.choices],
      answer: question.answer,
      explanation: question.explanation,
      difficulty: question.difficulty,
    });
    setBuilderErrors([]);
  }

  function removeQuestion(index: number) {
    setDraft((current) => (current ? { ...current, questions: current.questions.filter((_, i) => i !== index) } : current));
  }

  function moveQuestion(index: number, direction: -1 | 1) {
    setDraft((current) => {
      if (!current) return current;
      const target = index + direction;
      if (target < 0 || target >= current.questions.length) return current;
      const next = [...current.questions];
      [next[index], next[target]] = [next[target]!, next[index]!];
      return { ...current, questions: next };
    });
  }

  function addGenerated(candidates: EnglishQuestionInput[], label: string, errors: string[] = []) {
    if (!draft) return;
    const added = dedupeQuestions(draft.questions, candidates);
    if (added.length > 0) setDraft({ ...draft, questions: [...draft.questions, ...added] });
    const messages = [...errors];
    messages.unshift(`${label}: added ${added.length} question(s).${candidates.length - added.length > 0 ? ` ${candidates.length - added.length} duplicate(s) skipped.` : ''}`);
    setGeneratorMessage(messages);
  }

  function handleGenerateVocab() {
    const result = generateVocabularyQuestions(vocabText, vocabTopic);
    if (result.ignoredLines.length > 0 && result.errors.length === 0) {
      setGeneratorMessage([`Skipped ${result.ignoredLines.length} line(s) without a word pair.`]);
    }
    if (result.questions.length === 0) {
      setGeneratorMessage(result.errors.length > 0 ? result.errors : ['No questions were generated.']);
      return;
    }
    addGenerated(result.questions, `Vocabulary (${result.pairCount} pairs, ${vocabTopic})`, result.errors);
  }

  function handleGenerateGrammar() {
    const questions = generateGrammarQuestions(grammarTopic);
    addGenerated(questions, `Grammar (${ENGLISH_TOPIC_BY_ID[grammarTopic]?.title ?? grammarTopic})`);
  }

  function handleGenerateFill() {
    const questions = generateFillBlankQuestions(grammarFillTopic);
    if (questions.length === 0) {
      setGeneratorMessage(['This topic has no fill-in-the-blank template. Choose another topic.']);
      return;
    }
    addGenerated(questions, `Fill in the blank (${ENGLISH_TOPIC_BY_ID[grammarFillTopic]?.title ?? grammarFillTopic})`);
  }

  async function handleExtract() {
    if (!uploadFile) {
      setGeneratorMessage(['Choose a PDF, DOCX, JPG or PNG file first.']);
      return;
    }
    setBusy(true);
    setGeneratorMessage([]);
    try {
      const result = await extractUpload(uploadFile);
      setExtraction(result);
      setExtractedText(result.text);
      setGeneratorMessage([
        `Extracted ${result.kind.toUpperCase()} ${result.pages ? `(${result.pages} page(s))` : ''}: ${result.text.length} characters. Check and edit the text below.`,
      ]);
    } catch (error) {
      setExtraction(null);
      setExtractedText('');
      setGeneratorMessage(errorText(error));
    } finally {
      setBusy(false);
    }
  }

  function saveDraft() {
    if (!draft) return;
    const errors = validateTestInput(draft, topicIds, classIds);
    if (errors.length > 0) {
      setFormErrors(errors);
      return;
    }
    setFormErrors([]);
    setBusy(true);
    const input = {
      title: draft.title.trim(),
      description: draft.description.trim(),
      instructions: draft.instructions.trim(),
      topicId: draft.topicId,
      difficulty: draft.difficulty,
      classId: draft.classId,
      questions: draft.questions,
    };
    void (async () => {
      try {
        const saved = draft.id ? await updateTeacherTest(draft.id, input) : await createTeacherTest(input);
        setTests((current) => {
          const exists = current.some((item) => item.id === saved.id);
          return exists ? current.map((item) => (item.id === saved.id ? saved : item)) : [saved, ...current];
        });
        setDraft(null);
        setNotice({ text: `Saved "${saved.title}" as a draft. Review it, then approve and publish it.`, tone: 'good' });
      } catch (error) {
        setFormErrors(errorText(error));
      } finally {
        setBusy(false);
      }
    })();
  }

  const statusCounts = useMemo(
    () => ({
      draft: tests.filter((test) => test.status === 'draft').length,
      approved: tests.filter((test) => test.status === 'approved').length,
      published: tests.filter((test) => test.status === 'published').length,
    }),
    [tests],
  );

  return (
    <div className="english-workspace" data-testid="english-tests">
      <div className="tests-head">
        <div>
          <div className="tests-title-row">
            <h2 className="section-title">English tests</h2>
            <span className="chip test-count-chip">{tests.length} tests</span>
          </div>
          <p className="test-showing">
            Create or upload, check the draft, edit questions, approve, then publish. Students only see published tests.
          </p>
        </div>
        <div className="tests-head-actions">
          <button type="button" className="btn btn-primary" onClick={openNewDraft} data-testid="english-new-test">
            <Icon name="add" /> New English test
          </button>
        </div>
      </div>

      {notice && (
        <div className={`english-notice ${notice.tone}`} role="status" data-testid="english-notice">
          {notice.text || 'Working...'}
        </div>
      )}

      {!draft && (
        <>
          <div className="english-status-row" data-testid="english-status-counts">
            <span className="chip">Drafts: {statusCounts.draft}</span>
            <span className="chip">Approved: {statusCounts.approved}</span>
            <span className="chip">Published: {statusCounts.published}</span>
            <span className="english-muted">Backend: {serverClasses.length} synced classes</span>
          </div>
          <EnglishStudents classes={serverClasses} />
          {loading ? (
            <p className="english-empty">Loading English tests from the backend...</p>
          ) : tests.length === 0 ? (
            <div className="card english-empty-card">
              <p className="english-empty">No English tests yet. Choose New English test to build one with the question types, generators or a document upload.</p>
            </div>
          ) : (
            <div className="english-test-list">
              {tests.map((test) => (
                <article key={test.id} className="card english-test-card" data-testid={`english-test-card-${test.id}`} data-status={test.status}>
                  <div className="english-test-main">
                    <div className="english-test-title-row">
                      <h3>{test.title}</h3>
                      <span className={`english-status status-${test.status}`} data-testid={`english-test-status-${test.id}`}>{STATUS_LABEL[test.status]}</span>
                    </div>
                    <p className="english-muted">
                      {test.topicTitle} · {DIFFICULTY_LABEL[test.difficulty]} · {test.questions.length} questions · Class: {test.className ?? 'not assigned'}
                    </p>
                    {test.description && <p className="english-test-desc">{test.description}</p>}
                    {test.questions.length > 0 && (
                      <details className="english-test-details">
                        <summary>Show {test.questions.length} questions</summary>
                        <ol>
                          {test.questions.map((question) => (
                            <li key={question.id}>
                              <strong>{QUESTION_TYPE_LABEL[question.type]}:</strong> {question.text} — answer: {question.choices[question.answer]}
                            </li>
                          ))}
                        </ol>
                      </details>
                    )}
                  </div>
                  <div className="english-test-actions">
                    <button type="button" className="btn btn-small" disabled={busy || test.status === 'published'} onClick={() => openEditDraft(test)} data-testid={`english-edit-${test.id}`} title={test.status === 'published' ? 'Unpublish before editing.' : undefined}>
                      <Icon name="edit" /> Edit
                    </button>
                    <button type="button" className="btn btn-small" disabled={test.questions.length === 0} onClick={() => setPreview({ title: test.title, description: test.description, topicId: test.topicId, difficulty: test.difficulty, questions: test.questions })} data-testid={`english-preview-${test.id}`}>
                      <Icon name="preview" /> Preview
                    </button>
                    {test.status === 'draft' && (
                      <button type="button" className="btn btn-primary btn-small" disabled={busy} onClick={() => handleApprove(test)} data-testid={`english-approve-${test.id}`}>
                        <Icon name="ready" /> Approve
                      </button>
                    )}
                    {test.status === 'approved' && (
                      <button type="button" className="btn btn-primary btn-small" disabled={busy} onClick={() => handlePublish(test)} data-testid={`english-publish-${test.id}`}>
                        <Icon name="upload" /> Publish
                      </button>
                    )}
                    {test.status === 'published' && (
                      <button type="button" className="btn btn-small" disabled={busy} onClick={() => handleUnpublish(test)} data-testid={`english-unpublish-${test.id}`}>
                        Unpublish
                      </button>
                    )}
                    <button type="button" className="btn btn-danger btn-small" disabled={busy || test.status === 'published'} onClick={() => setPendingDelete(test)} data-testid={`english-delete-${test.id}`} title={test.status === 'published' ? 'Unpublish before deleting.' : undefined}>
                      <Icon name="delete" /> Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}

      {draft && (
        <section className="card english-editor" data-testid="english-editor">
          <div className="builder-heading">
            <div>
              <h3 className="builder-title">{draft.id ? 'Edit English test draft' : 'New English test'}</h3>
              <p className="builder-sub">Saving always puts the test in Draft. Approve and publish it from the tests list.</p>
            </div>
            <button type="button" className="btn btn-small" onClick={() => { setDraft(null); setFormErrors([]); }} data-testid="english-editor-close">
              Back to tests
            </button>
          </div>

          {formErrors.length > 0 && (
            <div className="form-errors" role="alert" data-testid="english-form-errors">
              <p>Fix these problems before saving:</p>
              <ul>{formErrors.map((error, index) => <li key={index}>{error}</li>)}</ul>
            </div>
          )}

          <div className="form-grid english-test-fields">
            <label className="field field-full">
              <span>Title</span>
              <input data-testid="english-title" value={draft.title} maxLength={200} onChange={(event) => setDraftField('title', event.target.value)} placeholder="Example: Everyday English Check 1" />
            </label>
            <label className="field">
              <span>English topic</span>
              <select data-testid="english-topic" value={draft.topicId} onChange={(event) => setDraftField('topicId', event.target.value)}>
                {ENGLISH_CATEGORIES.map((category) => (
                  <optgroup key={category.id} label={category.title}>
                    {topicsInCategory(category.id).map((topic) => <option key={topic.id} value={topic.id}>{topic.title}</option>)}
                  </optgroup>
                ))}
              </select>
            </label>
            <label className="field">
              <span>Difficulty</span>
              <select data-testid="english-difficulty" value={draft.difficulty} onChange={(event) => setDraftField('difficulty', event.target.value as EnglishDifficulty)}>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </label>
            <label className="field">
              <span>Assign to class</span>
              <select data-testid="english-class" value={draft.classId} onChange={(event) => setDraftField('classId', event.target.value)}>
                <option value="">Choose a class</option>
                {serverClasses.map((item) => <option key={item.id} value={item.id}>{item.name}{item.grade ? ` (${item.grade})` : ''}</option>)}
              </select>
              {serverClasses.length === 0 && <small className="field-hint warn">Add a class in the Classes tab first. It syncs to the English backend when this tab opens.</small>}
            </label>
            <label className="field field-full">
              <span>Description</span>
              <textarea data-testid="english-description" rows={2} value={draft.description} onChange={(event) => setDraftField('description', event.target.value)} placeholder="What does this test check?" />
            </label>
            <label className="field field-full">
              <span>Instructions for students (optional)</span>
              <textarea data-testid="english-instructions" rows={2} value={draft.instructions} onChange={(event) => setDraftField('instructions', event.target.value)} placeholder="Example: Read each question and choose the best answer." />
            </label>
          </div>

          <div className="english-editor-grid">
            <section className="english-panel">
              <h4 className="builder-title">Add a question</h4>
              <div className="form-grid">
                <label className="field">
                  <span>Question type</span>
                  <select data-testid="english-q-type" value={builder.type} onChange={(event) => changeBuilderType(event.target.value as QuestionType)}>
                    {QUESTION_TYPES.map((type) => <option key={type} value={type}>{QUESTION_TYPE_LABEL[type]}</option>)}
                  </select>
                </label>
                <label className="field">
                  <span>Difficulty</span>
                  <select data-testid="english-q-difficulty" value={builder.difficulty} onChange={(event) => setBuilder({ ...builder, difficulty: event.target.value as EnglishDifficulty })}>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </label>
                <label className="field field-full">
                  <span>Question text {builder.type === 'fill-in-blank' && '(include ___ for the missing word)'}</span>
                  <textarea data-testid="english-q-text" rows={2} value={builder.text} onChange={(event) => setBuilder({ ...builder, text: event.target.value })} placeholder={builder.type === 'fill-in-blank' ? 'She ___ to school every day.' : 'Type the question here.'} />
                </label>
              </div>
              <fieldset className="choices-field">
                <legend>{builder.type === 'true-false' ? 'True / False choices' : 'Answer choices (choose the correct radio button)'}</legend>
                {builder.choices.map((choice, index) => (
                  <div className="choice-row" key={index}>
                    <input type="radio" className="answer-radio" name="english-correct-answer" checked={builder.answer === index} onChange={() => setBuilder({ ...builder, answer: index })} data-testid={`english-q-answer-${index}`} aria-label={`Correct answer ${String.fromCharCode(65 + index)}`} />
                    <input className="choice-input" data-testid={`english-q-choice-${index}`} value={choice} disabled={builder.type === 'true-false'} placeholder={`Choice ${String.fromCharCode(65 + index)}`} onChange={(event) => setBuilder({ ...builder, choices: builder.choices.map((item, i) => (i === index ? event.target.value : item)) })} />
                    {builder.type !== 'true-false' && builder.choices.length > 2 && (
                      <button type="button" className="btn btn-small" onClick={() => setBuilder({ ...builder, choices: builder.choices.filter((_, i) => i !== index), answer: builder.answer >= index && builder.answer > 0 ? builder.answer - 1 : builder.answer })} aria-label={`Remove choice ${index + 1}`}>Remove</button>
                    )}
                  </div>
                ))}
                {builder.type !== 'true-false' && builder.choices.length < 6 && (
                  <button type="button" className="btn btn-small" onClick={() => setBuilder({ ...builder, choices: [...builder.choices, ''] })} data-testid="english-q-add-choice">Add choice</button>
                )}
              </fieldset>
              <label className="field field-full">
                <span>Explanation</span>
                <textarea data-testid="english-q-explanation" rows={2} value={builder.explanation} onChange={(event) => setBuilder({ ...builder, explanation: event.target.value })} placeholder="Why is this the correct answer?" />
              </label>
              {builderErrors.length > 0 && <div className="form-errors" role="alert" data-testid="english-builder-errors"><ul>{builderErrors.map((error, index) => <li key={index}>{error}</li>)}</ul></div>}
              <div className="english-row">
                <button type="button" className="btn btn-primary" onClick={addOrUpdateBuilderQuestion} data-testid="english-add-question">
                  <Icon name="add" /> {builder.id ? 'Update question' : 'Add question'}
                </button>
                {builder.id && (
                  <button type="button" className="btn" onClick={() => { setBuilder(blankBuilder(builder.type)); setBuilderErrors([]); }}>Cancel edit</button>
                )}
              </div>
            </section>

            <section className="english-panel">
              <div className="builder-heading">
                <h4 className="builder-title">Questions in this test ({draft.questions.length})</h4>
                <button type="button" className="btn btn-small" onClick={() => setPreview({ title: draft.title, description: draft.description, topicId: draft.topicId, difficulty: draft.difficulty, questions: draft.questions })} data-testid="english-preview" disabled={draft.questions.length === 0}>
                  <Icon name="preview" /> Preview test
                </button>
              </div>
              {draft.questions.length === 0 ? (
                <p className="english-empty">No questions yet. Add one by hand, generate from templates, or upload a document.</p>
              ) : (
                <ol className="english-draft-questions">
                  {draft.questions.map((question, index) => (
                    <li key={question.id ?? index} className="english-draft-question" data-testid={`english-question-${index}`}>
                      <div>
                        <span className="chip">{QUESTION_TYPE_LABEL[question.type]}</span>
                        <p className="english-draft-text">{question.text}</p>
                        <p className="english-muted">Answer: {question.choices[question.answer]}</p>
                      </div>
                      <div className="english-q-actions">
                        <button type="button" className="btn btn-small" onClick={() => editQuestion(index)} disabled={builder.id !== null} data-testid={`english-edit-question-${index}`} title={builder.id !== null ? 'Finish the current edit first.' : undefined}><Icon name="edit" /></button>
                        <button type="button" className="btn btn-small" onClick={() => moveQuestion(index, -1)} disabled={index === 0} aria-label="Move up"><Icon name="up" /></button>
                        <button type="button" className="btn btn-small" onClick={() => moveQuestion(index, 1)} disabled={index === draft.questions.length - 1} aria-label="Move down"><Icon name="down" /></button>
                        <button type="button" className="btn btn-small btn-ghost-danger" onClick={() => removeQuestion(index)} data-testid={`english-remove-question-${index}`} aria-label="Remove question"><Icon name="delete" /></button>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          </div>

          {generatorMessage.length > 0 && (
            <div className={`english-notice ${generatorMessage.some((line) => /add at least|could not|not available|larger|not supported|Choose a|not published/i.test(line)) ? 'bad' : 'info'}`} data-testid="english-generator-message">
              {generatorMessage.map((line, index) => <p key={index}>{line}</p>)}
            </div>
          )}

          <div className="english-editor-grid">
            <section className="english-panel" data-testid="english-vocab-panel">
              <h4 className="builder-title">Vocabulary generator (no AI)</h4>
              <p className="builder-sub">Write one pair per line: <code>English — Uzbek</code>. A dash, colon or equals sign also works. Add at least 4 pairs. The generator makes English → Uzbek and Uzbek → English questions and shuffles the options.</p>
              <label className="field">
                <span>Vocabulary topic</span>
                <select value={vocabTopic} onChange={(event) => setVocabTopic(event.target.value)} data-testid="english-vocab-topic">
                  {vocabTopics.map((topic) => <option key={topic.id} value={topic.id}>{topic.title}</option>)}
                </select>
              </label>
              <label className="field field-full">
                <span>Word pairs</span>
                <textarea rows={5} value={vocabText} onChange={(event) => setVocabText(event.target.value)} data-testid="english-vocab-input" placeholder={'Achieve — Erishmoq\nImprove — Yaxshilamoq\nKnowledge — Bilim\nConfident — Ishonchli'} />
              </label>
              <button type="button" className="btn btn-primary" onClick={handleGenerateVocab} data-testid="english-generate-vocab">Generate vocabulary questions</button>
            </section>

            <section className="english-panel" data-testid="english-template-panel">
              <h4 className="builder-title">Grammar and fill-in-the-blank templates</h4>
              <p className="builder-sub">Rules are stored separately from the templates. Generated questions are added as editable drafts with the correct answer marked.</p>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="english-grammar-topic">Grammar topic</label>
                  <select id="english-grammar-topic" value={grammarTopic} onChange={(event) => setGrammarTopic(event.target.value)} data-testid="english-grammar-topic">
                    {topicsInCategory('grammar').map((topic) => <option key={topic.id} value={topic.id}>{topic.title}</option>)}
                  </select>
                  <button type="button" className="btn btn-primary btn-small" onClick={handleGenerateGrammar} data-testid="english-generate-grammar">Generate grammar questions</button>
                  {GRAMMAR_RULE_BY_TOPIC[grammarTopic] && (
                    <p className="english-rule"><strong>Rule:</strong> {GRAMMAR_RULE_BY_TOPIC[grammarTopic]!.rule} <em>{GRAMMAR_RULE_BY_TOPIC[grammarTopic]!.commonMistake}</em></p>
                  )}
                </div>
                <div className="field">
                  <label htmlFor="english-fill-topic">Fill-in-the-blank topic</label>
                  <select id="english-fill-topic" value={grammarFillTopic} onChange={(event) => setGrammarFillTopic(event.target.value)} data-testid="english-fill-topic">
                    {ENGLISH_TOPICS.map((topic) => <option key={topic.id} value={topic.id}>{topic.title}</option>)}
                  </select>
                  <button type="button" className="btn btn-primary btn-small" onClick={handleGenerateFill} data-testid="english-generate-fill">Generate fill-in-the-blank questions</button>
                  <p className="builder-sub">Only fixed fill-in-the-blank templates are used. Uploaded text is never turned into questions automatically.</p>
                </div>
              </div>
            </section>
          </div>

          <section className="english-panel" data-testid="english-upload-panel">
            <h4 className="builder-title">Upload a document (PDF, DOCX, JPG, JPEG or PNG, max 10 MB)</h4>
            <p className="builder-sub">Text is extracted with PyMuPDF (PDF), python-docx (DOCX) and Tesseract OCR (images). OCR can miss words and layout. Check and edit the text below, then copy lines into the word-pairs box by hand. Nothing is generated from the text automatically.</p>
            <div className="english-row">
              <input type="file" accept=".pdf,.docx,.jpg,.jpeg,.png" onChange={(event) => setUploadFile(event.target.files?.[0] ?? null)} data-testid="english-upload-input" />
              <button type="button" className="btn btn-primary" onClick={handleExtract} disabled={busy || !uploadFile} data-testid="english-extract">
                <Icon name="upload" /> {busy ? 'Extracting...' : 'Extract text'}
              </button>
            </div>
            {extraction && (
              <>
                <p className="english-muted" data-testid="english-extraction-info">
                  {extraction.fileName} · {extraction.kind.toUpperCase()} · {extraction.size} bytes{extraction.pages ? ` · ${extraction.pages} page(s)` : ''}
                </p>
                {extraction.warnings.length > 0 && (
                  <ul className="english-warnings" data-testid="english-extraction-warnings">
                    {extraction.warnings.map((warning, index) => <li key={index}>{warning}</li>)}
                  </ul>
                )}
                <label className="field field-full">
                  <span>Extracted text (editable)</span>
                  <textarea rows={7} value={extractedText} onChange={(event) => setExtractedText(event.target.value)} data-testid="english-extracted-text" />
                </label>
                <div className="english-row">
                  <button type="button" className="btn btn-small" onClick={() => setVocabText(extractedText)} data-testid="english-use-extracted">Copy text to word pairs box</button>
                  <button type="button" className="btn btn-small" onClick={() => setExtractedText('')} data-testid="english-clear-extracted">Clear extracted text</button>
                </div>
              </>
            )}
          </section>

          <div className="english-editor-foot">
            <button type="button" className="btn btn-primary" onClick={saveDraft} disabled={busy} data-testid="english-save">
              {busy ? 'Saving...' : 'Save draft'}
            </button>
            <button type="button" className="btn" onClick={() => { setDraft(null); setFormErrors([]); }} disabled={busy}>Cancel</button>
            <span className="english-muted">The server checks every question again before saving.</span>
          </div>
        </section>
      )}

      {preview && (
        <TestPreviewModal
          title={preview.title}
          description={preview.description}
          topicId={preview.topicId}
          difficulty={preview.difficulty}
          questions={preview.questions}
          onClose={() => setPreview(null)}
        />
      )}

      {pendingDelete && (
        <div className="modal-layer" role="dialog" aria-modal="true" data-testid="english-delete-modal">
          <div className="modal-card test-delete-card">
            <div className="modal-head">
              <div>
                <h3 className="modal-title">Delete this English test?</h3>
                <p className="modal-sub">This action cannot be undone.</p>
              </div>
            </div>
            <div className="modal-body">
              <p className="test-delete-text">Delete <strong>{pendingDelete.title}</strong> and its {pendingDelete.questions.length} questions? Student attempts for this test are also deleted.</p>
            </div>
            <div className="modal-foot">
              <button type="button" className="btn" onClick={() => setPendingDelete(null)} data-testid="english-delete-cancel">Cancel</button>
              <button type="button" className="btn btn-danger" onClick={() => void confirmDelete()} data-testid="english-delete-confirm"><Icon name="delete" /> Delete test</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
