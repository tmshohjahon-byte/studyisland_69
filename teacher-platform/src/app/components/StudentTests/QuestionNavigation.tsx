import type { Question } from '@/core/questions/schema';
import type { TeacherTest } from '@/core/tests/teacherTest';
import { isQuestionAnswered } from '@/core/attempts/actions';

interface QuestionNavigationProps {
  test: TeacherTest;
  questions: readonly Question[];
  answers: Record<string, string>;
  currentIndex: number;
  onSelect(index: number): void;
}

/** Numbered question buttons with answered, unanswered and current markers. */
export function QuestionNavigation({
  test,
  questions,
  answers,
  currentIndex,
  onSelect,
}: QuestionNavigationProps) {
  const byId = new Map(questions.map((question) => [question.id, question]));

  return (
    <nav className="student-question-nav" aria-label="Question navigation" data-testid="student-question-nav">
      <h3 className="student-nav-title">Questions</h3>
      <div className="student-nav-legend" aria-hidden="true">
        <span><i className="student-nav-dot answered" /> Answered</span>
        <span><i className="student-nav-dot unanswered" /> Unanswered</span>
        <span><i className="student-nav-dot current" /> Current</span>
      </div>
      <div className="student-nav-grid">
        {test.questionIds.map((questionId, index) => {
          const answered = isQuestionAnswered(byId.get(questionId), answers);
          const current = index === currentIndex;
          const classes = [
            'student-nav-btn',
            answered ? 'answered' : 'unanswered',
            current ? 'current' : '',
          ].filter(Boolean).join(' ');
          return (
            <button
              key={questionId}
              type="button"
              className={classes}
              onClick={() => onSelect(index)}
              aria-current={current ? 'step' : undefined}
              aria-label={`Question ${index + 1}, ${answered ? 'answered' : 'unanswered'}${current ? ', current' : ''}`}
              data-testid={`student-nav-${index + 1}`}
              data-state={answered ? 'answered' : 'unanswered'}
              data-current={current ? 'true' : 'false'}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
