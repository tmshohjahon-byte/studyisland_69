import type { Difficulty } from '../types';

export const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
};

export function formatLearningTime(iso: string | null): string {
  if (!iso) return 'No attempts yet';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Unknown time';
  return date.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
}

export function scoreText(score: number | null): string {
  return score === null ? '-' : `${score}%`;
}
