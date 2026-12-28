import { el } from '@/ui/dom';
import { masteryLevel } from '../mastery-service';
import { MASTERY_LABEL, type LearningTopic, type Subject, type TopicProgress } from '../types';
import { DIFFICULTY_LABEL } from './viewHelpers';

export interface LessonViewHandlers {
  onBack(): void;
  onStartQuiz(): void;
}

/** One complete lesson: explanation, objectives, sections, examples, key concepts and Start Quiz. */
export function renderLessonView(
  subject: Subject,
  topic: LearningTopic,
  progress: TopicProgress | undefined,
  prerequisiteTitles: string[],
  handlers: LessonViewHandlers,
): HTMLElement {
  const wrap = el('div', 'learning-lesson');
  wrap.dataset.topicId = topic.id;
  wrap.dataset.testid = 'learning-lesson';

  const back = el('button', 'learning-link learning-lesson-back', 'Back to topics');
  back.type = 'button';
  back.dataset.testid = 'learning-lesson-back';
  back.addEventListener('click', () => handlers.onBack());
  wrap.append(back);

  const meta = el('div', 'learning-lesson-meta');
  meta.append(
    el('span', `subject-pill subject-${subject.id}`, subject.title),
    el('span', `difficulty-tag ${topic.difficulty}`, DIFFICULTY_LABEL[topic.difficulty]),
    el('span', 'learning-meta-text', `${topic.estimatedMinutes} min`),
    el('span', `mastery-badge mastery-${masteryLevel(progress)}`, MASTERY_LABEL[masteryLevel(progress)]),
  );
  wrap.append(meta);

  const title = el('h3', 'learning-lesson-title', topic.lesson.title);
  title.dataset.testid = 'learning-lesson-title';
  const explanation = el('p', 'learning-lesson-explanation', topic.lesson.explanation);
  wrap.append(title, explanation);

  if (prerequisiteTitles.length > 0) {
    wrap.append(el('p', 'learning-prereq', `Recommended after: ${prerequisiteTitles.join(', ')}`));
  }

  const objectives = el('section', 'learning-block learning-objectives-block');
  objectives.append(el('h4', 'learning-block-title', 'Learning objectives'));
  const objList = el('ul', 'learning-objectives');
  for (const objective of topic.lesson.objectives) objList.append(el('li', '', objective));
  objectives.append(objList);
  wrap.append(objectives);

  for (const section of topic.lesson.sections) {
    const block = el('section', 'learning-block learning-section');
    block.append(el('h4', 'learning-block-title', section.heading));
    for (const paragraph of section.paragraphs) block.append(el('p', 'learning-paragraph', paragraph));
    wrap.append(block);
  }

  const examples = el('section', 'learning-block learning-examples');
  examples.append(el('h4', 'learning-block-title', 'Examples'));
  topic.lesson.examples.forEach((example, index) => {
    const box = el('div', 'learning-example');
    box.dataset.testid = `learning-example-${index}`;
    box.append(el('h5', 'learning-example-title', example.title));
    const problem = el('p', 'learning-example-line');
    problem.append(el('strong', '', 'Problem: '), document.createTextNode(example.problem));
    const solution = el('p', 'learning-example-line learning-example-solution');
    solution.append(el('strong', '', 'Solution: '), document.createTextNode(example.solution));
    box.append(problem, solution);
    examples.append(box);
  });
  wrap.append(examples);

  const concepts = el('section', 'learning-block learning-key-concepts-block');
  concepts.append(el('h4', 'learning-block-title', 'Key concepts'));
  const conceptList = el('ul', 'learning-key-concepts');
  for (const concept of topic.lesson.keyConcepts) conceptList.append(el('li', '', concept));
  concepts.append(conceptList);
  wrap.append(concepts);

  const footer = el('div', 'learning-lesson-footer');
  const start = el('button', 'btn btn-green learning-start-quiz', 'Start Quiz');
  start.type = 'button';
  start.dataset.testid = 'learning-start-quiz';
  start.setAttribute('aria-label', `Start quiz: ${topic.title}`);
  start.addEventListener('click', () => handlers.onStartQuiz());
  footer.append(
    start,
    el('p', 'learning-quiz-note', `${topic.quiz.length} questions · No coins or XP are given in Learning quizzes.`),
  );
  wrap.append(footer);
  return wrap;
}
