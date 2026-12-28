import { bankStats } from '@/core/questions/actions';
import { DIFFICULTY_LABEL, type Difficulty, type QuestionBank } from '@/core/questions/schema';
import { Icon } from '@/app/components/Icon';

interface DashboardProps {
  bank: QuestionBank;
  submittedAttempts: number;
  onOpenBank(): void;
  onOpenTransfer(): void;
}

const DIFFICULTY_ORDER: Difficulty[] = ['easy', 'medium', 'hard'];

/** Overview of the local question bank: totals, topics, difficulty and next steps. */
export function Dashboard({ bank, submittedAttempts, onOpenBank, onOpenTransfer }: DashboardProps) {
  const stats = bankStats(bank);
  const maxTopic = Math.max(1, ...stats.byTopic.map((topic) => topic.count));
  const topicsCovered = stats.byTopic.filter((topic) => topic.count > 0).length;

  return (
    <section className="tab-panel" aria-label="Dashboard" data-testid="dashboard-panel">
      <div className="dashboard-intro">
        <div>
          <p className="eyebrow">TEACHER WORKSPACE</p>
          <h2 className="section-title">Question bank overview</h2>
          <p className="section-sub">A clear view of the content saved in this browser.</p>
        </div>
        <span className="local-status"><span className="local-status-dot" />Saved in this browser</span>
      </div>

      <div className="stat-grid">
        <div className="stat-card stat-questions">
          <div className="stat-topline"><p className="stat-label">Questions in this bank</p><span className="stat-icon"><Icon name="questions" /></span></div>
          <p className="stat-value" data-testid="stat-total">
            {stats.total}
          </p>
          <p className="stat-note">Across your question library</p>
        </div>
        <div className="stat-card stat-topics">
          <div className="stat-topline"><p className="stat-label">Topics with questions</p><span className="stat-icon"><Icon name="topics" /></span></div>
          <p className="stat-value" data-testid="stat-topics">
            {topicsCovered} of 5
          </p>
          <p className="stat-note">Of the 5 available topics</p>
        </div>
        <div className="stat-card stat-ready">
          <div className="stat-topline"><p className="stat-label">Ready to use</p><span className="stat-icon"><Icon name="ready" /></span></div>
          <p className="stat-value" data-testid="stat-ready">
            {stats.ready}
          </p>
          <p className="stat-note">Have an explanation for students</p>
        </div>
        <div className={`stat-card stat-warn${stats.needsWork > 0 ? ' has-work' : ''}`}>
          <div className="stat-topline"><p className="stat-label">Need an explanation</p><span className="stat-icon"><Icon name="explanation" /></span></div>
          <p className="stat-value" data-testid="stat-needs-work">
            {stats.needsWork}
          </p>
          <p className="stat-note">Add an explanation so students learn from mistakes</p>
        </div>
        <div className="stat-card stat-attempts">
          <div className="stat-topline"><p className="stat-label">Submitted attempts</p><span className="stat-icon"><Icon name="ready" /></span></div>
          <p className="stat-value" data-testid="stat-submitted-attempts">
            {submittedAttempts}
          </p>
          <p className="stat-note">Tests submitted by students</p>
        </div>
      </div>

      <div className="dash-grid">
        <section className="card overview-card">
          <div className="card-heading"><span className="card-icon"><Icon name="topics" /></span><div><h2 className="card-title">Questions per topic</h2><p className="card-sub">Content coverage in this bank</p></div></div>
          <ul className="topic-bars">
            {stats.byTopic.map((topic) => (
              <li key={topic.id} data-testid={`topic-row-${topic.id}`}>
                <span className="topic-bar-name">{topic.name}</span>
                <span className="topic-bar-track" aria-hidden="true">
                  <span className="topic-bar-fill" style={{ width: `${Math.round((topic.count / maxTopic) * 100)}%` }} />
                </span>
                <span className="topic-bar-count">{topic.count}</span>
              </li>
            ))}
            {stats.otherTopics.map((topic) => (
              <li key={topic.id}>
                <span className="topic-bar-name">{topic.id}</span>
                <span className="topic-bar-track" aria-hidden="true">
                  <span className="topic-bar-fill" style={{ width: `${Math.round((topic.count / maxTopic) * 100)}%` }} />
                </span>
                <span className="topic-bar-count">{topic.count}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card overview-card">
          <div className="card-heading"><span className="card-icon card-icon-gold"><Icon name="questions" /></span><div><h2 className="card-title">Questions per difficulty</h2><p className="card-sub">Current mix of question levels</p></div></div>
          <ul className="difficulty-list">
            {DIFFICULTY_ORDER.map((difficulty) => (
              <li key={difficulty}>
                <span className={`chip chip-${difficulty}`}>{DIFFICULTY_LABEL[difficulty]}</span>
                <span className="difficulty-count" data-testid={`difficulty-count-${difficulty}`}>
                  {stats.byDifficulty[difficulty]}
                </span>
              </li>
            ))}
          </ul>
          <p className="hint-line">
            The student gets unseen questions first. Questions answered correctly before pay a smaller practice
            reward, so repeating a topic helps practice but does not farm resources.
          </p>
        </section>
      </div>

      <section className="card next-card">
        <div className="card-heading"><span className="card-icon card-icon-green"><Icon name="island" /></span><div><h2 className="card-title">Keep building your bank</h2><p className="card-sub">Create content or move a bank between apps</p></div></div>
        <div className="next-actions">
          <button type="button" className="btn btn-primary" onClick={onOpenBank} data-testid="dashboard-open-bank">
            <Icon name="bank" /> Open question bank
          </button>
          <button type="button" className="btn btn-ghost" onClick={onOpenTransfer} data-testid="dashboard-open-transfer">
            <Icon name="transfer" /> Export or import a file
          </button>
        </div>
        <p className="dashboard-limit-note">
          Only submitted attempt totals are shown here. The game keeps its own progress in its browser, and this panel
          keeps the question bank, students, classes, tests and submitted test attempts. There is no server or sign-in
          yet.
        </p>
      </section>
    </section>
  );
}
