import type { HudIconKind } from './icons';

/** Features that open a screen or panel from the HUD. */
export type FeatureId = 'game' | 'learning' | 'league' | 'friends' | 'club' | 'daily' | 'quest';

/** Features that still use the placeholder panel. Learning and Quest have real panels. */
export type PlaceholderFeatureId = Exclude<FeatureId, 'learning' | 'quest'>;

/** Order of the buttons in the left navigation rail. */
export const NAV_ORDER: readonly FeatureId[] = ['game', 'learning', 'league', 'friends', 'club', 'daily'];

export type FeatureTone = 'green' | 'teal' | 'purple' | 'blue' | 'red' | 'gold';

/** Layout preview kind drawn inside a placeholder panel. */
export type FeaturePreviewKind = 'game' | 'league' | 'friends' | 'club' | 'daily';

export interface NavItemDef {
  id: FeatureId;
  /** Short label on the button. */
  label: string;
  title: string;
  tagline: string;
  icon: HudIconKind;
}

export interface FeatureScreenDef {
  id: PlaceholderFeatureId;
  /** Short label on the button. */
  label: string;
  /** Panel heading. */
  title: string;
  /** One line under the heading. */
  tagline: string;
  tone: FeatureTone;
  icon: HudIconKind;
  status: string;
  purpose: string;
  planned: readonly string[];
  preview: FeaturePreviewKind;
  previewNote: string;
}

/**
 * Content of the placeholder screens. These screens explain the planned feature and show a layout
 * preview. They do not read or change player progress and they do not pretend the feature is live.
 */
export const FEATURE_SCREENS: Record<PlaceholderFeatureId, FeatureScreenDef> = {
  game: {
    id: 'game',
    label: 'Game',
    title: 'Game',
    tagline: 'Your home base on Study Island.',
    tone: 'green',
    icon: 'game',
    status: 'Under Development',
    purpose:
      'The Game hub will be the home view of Study Island. It will show your island, current class activities and a quick path to Study, Build, Quests and Daily tasks.',
    planned: [
      'One home view for the island and current activities',
      'Shortcuts to Study, Build, Quests and Daily tasks',
      'Class events and news from your teacher',
    ],
    preview: 'game',
    previewNote: 'Example layout only. For now, the island behind this panel is the live game view.',
  },
  league: {
    id: 'league',
    label: 'League',
    title: 'League',
    tagline: 'Friendly weekly progress for your class.',
    tone: 'purple',
    icon: 'league',
    status: 'Under Development',
    purpose:
      'The League will show friendly weekly progress for your class or school. It will use verified learning points only, not time spent in the game.',
    planned: [
      'Weekly class and school groups',
      'Points from correct online learning only',
      'A personal opt-out and no pressure to compete',
      'Offline work still earns island rewards after sync, with no league points',
    ],
    preview: 'league',
    previewNote: 'Example layout only. No leaderboard is running yet and no student names are shown.',
  },
  friends: {
    id: 'friends',
    label: 'Friends',
    title: 'Friends',
    tagline: 'Visit classmates and share safe challenges.',
    tone: 'blue',
    icon: 'friends',
    status: 'Under Development',
    purpose:
      'Friends will let you find classmates in your own class, visit their islands and send safe, teacher-approved challenges.',
    planned: [
      'Classmate list from your class only',
      'Island visits and friendly learning challenges',
      'No private chat and no free-text messages',
      'Turn visibility on or off at any time',
    ],
    preview: 'friends',
    previewNote: 'Example layout only. Teachers must turn on social features first, and they are off by default.',
  },
  club: {
    id: 'club',
    label: 'Club',
    title: 'Club',
    tagline: 'Small groups with shared learning goals.',
    tone: 'red',
    icon: 'club',
    status: 'Under Development',
    purpose:
      'Clubs will be small groups in your class or school. Members will work on shared goals and take part in club events together.',
    planned: [
      'Join a class or school club',
      'Shared learning goals and club events',
      'Moderated club names and messages chosen by the teacher',
    ],
    preview: 'club',
    previewNote: 'Example layout only. No clubs exist yet.',
  },
  daily: {
    id: 'daily',
    label: 'Daily',
    title: 'Daily',
    tagline: 'Three short learning goals each day.',
    tone: 'gold',
    icon: 'daily',
    status: 'Under Development',
    purpose:
      'Daily tasks will give you three short learning goals each day, such as finishing one round or answering new questions correctly.',
    planned: [
      'Three daily tasks with small rewards',
      'One daily bonus when all three tasks are done',
      'Tasks reset each day',
      'No penalty for a missed day',
    ],
    preview: 'daily',
    previewNote: 'Example layout only. Daily tasks are not active yet and nothing is being counted today.',
  },
};

function navFrom(def: FeatureScreenDef): NavItemDef {
  return { id: def.id, label: def.label, title: def.title, tagline: def.tagline, icon: def.icon };
}

/** Button labels, tooltips and icons for every item in the left navigation rail. */
export const NAV_ITEMS: Record<FeatureId, NavItemDef> = {
  game: navFrom(FEATURE_SCREENS.game),
  learning: {
    id: 'learning',
    label: 'Learning',
    title: 'Learning',
    tagline: 'Lessons, quizzes, progress and mistake review.',
    icon: 'lessons',
  },
  league: navFrom(FEATURE_SCREENS.league),
  friends: navFrom(FEATURE_SCREENS.friends),
  club: navFrom(FEATURE_SCREENS.club),
  daily: navFrom(FEATURE_SCREENS.daily),
  quest: {
    id: 'quest',
    label: 'Quest',
    title: 'Quests',
    tagline: 'Short adventures with a clear goal.',
    icon: 'quest',
  },
};
