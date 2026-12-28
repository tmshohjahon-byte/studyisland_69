import * as THREE from 'three';
import { BUILD_XP, LEVEL_UP_COINS, LEVEL_UP_GEMS, MAX_BUILDING_LEVEL, ROUND_SIZE, TUTORIAL_STEPS } from '@/core/balance';
import { bankInfo, importQuestionText, useBuiltInBank, type BankInfo } from '@/core/bankStore';
import { TOPICS, hasTopic, pickRoundQuestions, topicCount } from '@/core/questions';
import {
  applyCorrectAnswer,
  applyWrongAnswer,
  buildingLevel,
  canAfford,
  purchaseBlocker,
  purchaseBuilding,
  purchaseDecor,
  roundGemReward,
} from '@/core/rules';
import { browserStorage, loadState, resetState, saveState, type StorageLike } from '@/core/storage';
import type {
  BuildFailure,
  BuildingDef,
  BuildingId,
  DecorDef,
  DecorId,
  GameState,
  Question,
  ResourceKey,
  Spot,
} from '@/core/types';
import { LearningService } from '@/learning/learning-service';
import type { LearningPanel } from '@/learning/components/LearningPanel';
import type { LearningSnapshot } from '@/learning/types';
import type { BuildingPanel } from '@/ui/buildingPanel';
import type { BuildPanel } from '@/ui/buildPanel';
import type { FeatureId } from '@/ui/featureScreens';
import type { Hud } from '@/ui/hud';
import type { FeaturePanel } from '@/ui/placeholderPanel';
import type { PickerTopic, QuizPanel } from '@/ui/quizPanel';
import type { ImportOutcome, SettingsPanel } from '@/ui/settingsPanel';
import type { TutorialPanel } from '@/ui/tutorial';
import type { QuestNotification } from '@/ui/quests/QuestNotification';
import type { QuestPanel } from '@/ui/quests/QuestPanel';
import type { QuestTracker } from '@/ui/quests/QuestTracker';
import { BUILDING_BY_ID, PLACEABLE_DEFS } from './buildingDefs';
import { DECOR_BY_ID, DECOR_DEFS } from './decorDefs';
import { PLACEMENT_ISSUE_TEXT, findFreeSpot, spotIssue, spotOf, type PlacementIssue } from './placement';
import type { QuestEvent, QuestObjectiveType, QuestProgressState } from './quests/Quest';
import { QuestManager } from './quests/QuestManager';
import { loadQuestProgress, resetQuestProgress, saveQuestProgress } from './quests/QuestProgress';
import { QUEST_DEFINITIONS } from './quests/QuestRegistry';
import { ISLAND_GUIDE, KNOWLEDGE_CRYSTAL_TARGET_ID, locationAt } from './quests/questTargets';
import type { World } from './world';
import { ZONES } from './zones';

interface RoundState {
  topic: string;
  questions: Question[];
  index: number;
  answered: boolean;
  correct: number;
  /** Correct answers that were the first correct answer for the question. */
  newCorrect: number;
  /** Correct answers on questions answered correctly before. */
  practiceCount: number;
  rewards: { coins: number; wood: number; stone: number; gems: number; xp: number };
  mistakes: Array<{ question: Question; chosen: number }>;
}

interface PlacementState {
  kind: 'building' | 'decor';
  def: BuildingDef | DecorDef;
  x: number;
  z: number;
  valid: boolean;
  issue: PlacementIssue | null;
}

/** Connects the 3D world, the saved state, the rules and the UI. */
export class GameController {
  private state: GameState;
  private round: RoundState | null = null;
  private placement: PlacementState | null = null;
  private readonly storage: StorageLike | null;
  private readonly quests: QuestManager;
  private readonly learning: LearningService;
  private lastIssueText = '';
  private lastIssueAt = 0;
  private lastQuestHintText = '';
  private lastQuestHintAt = 0;

  constructor(
    private readonly world: World,
    private readonly hud: Hud,
    private readonly buildPanel: BuildPanel,
    private readonly buildingPanel: BuildingPanel,
    private readonly quizPanel: QuizPanel,
    private readonly tutorialPanel: TutorialPanel,
    private readonly settingsPanel: SettingsPanel,
    private readonly featurePanel: FeaturePanel,
    private readonly questPanel: QuestPanel,
    private readonly questTracker: QuestTracker,
    private readonly questNotification: QuestNotification,
    private readonly learningPanel: LearningPanel,
    storage: StorageLike | null = browserStorage(),
  ) {
    this.storage = storage;
    this.state = loadState(storage);
    this.quests = new QuestManager(QUEST_DEFINITIONS, loadQuestProgress(QUEST_DEFINITIONS, storage));
    this.learning = new LearningService(storage);
    window.addEventListener('keydown', this.onKeyDown);
  }

  start(): void {
    if (this.reconcilePositions()) saveState(this.state, this.storage);
    this.syncWorld();
    this.syncQuests();
    this.applyReducedMotion();
    this.hud.fadeHint();
    if (this.state.tutorialStep < TUTORIAL_STEPS) {
      this.tutorialPanel.show(this.state.tutorialStep);
    }
  }

  /** Shows the whole island as saved in the current state. */
  private syncWorld(): void {
    for (const def of PLACEABLE_DEFS) {
      const level = this.state.buildings[def.id] ?? 0;
      const pos = level > 0 ? spotOf(this.state, def) : def.plot;
      this.world.setBuilding(def.id, level, pos, false);
    }
    this.world.setCastleLevel(this.state.buildings.castle ?? 1, false);
    this.world.restoreZones(this.state.level);
    this.world.clearDecor();
    for (const decor of DECOR_DEFS) {
      for (const spot of this.state.decorations[decor.id] ?? []) {
        this.world.addDecor(decor.id, spot, false);
      }
    }
    this.refreshMarkers();
    this.refreshHud();
  }

  // ---------- Panels ----------

  private isBusy(): boolean {
    return (
      this.round !== null ||
      this.placement !== null ||
      this.tutorialPanel.isOpen() ||
      this.settingsPanel.isOpen() ||
      this.featurePanel.isOpen() ||
      this.questPanel.isOpen() ||
      this.learningPanel.isOpen()
    );
  }

  // ---------- Feature screens ----------

  /** Opens the real Learning or Quest Panel, or a placeholder screen for other features. */
  openFeature(id: FeatureId): void {
    if (this.round || this.placement || this.tutorialPanel.isOpen() || this.settingsPanel.isOpen()) return;
    if (id === 'learning') {
      if (this.questPanel.isOpen() || this.featurePanel.isOpen()) return;
      this.buildingPanel.hide();
      this.buildPanel.hide();
      this.hud.setTip(null);
      this.learning.clearSession();
      this.learningPanel.show(this.learning.snapshot());
      this.hud.setActiveFeature('learning');
      return;
    }
    if (id === 'quest') {
      if (this.learningPanel.isOpen()) return;
      this.buildingPanel.hide();
      this.buildPanel.hide();
      this.featurePanel.hide();
      this.hud.setTip(null);
      this.hud.setActiveFeature(null);
      this.questPanel.show(this.quests.snapshot());
      return;
    }
    if (this.questPanel.isOpen() || this.learningPanel.isOpen()) return;
    this.buildingPanel.hide();
    this.buildPanel.hide();
    this.hud.setTip(null);
    this.featurePanel.show(id);
    this.hud.setActiveFeature(id);
  }

  closeFeature(): void {
    if (this.learningPanel.isOpen()) {
      this.learningPanel.hide();
      this.learning.clearSession();
      this.hud.setActiveFeature(null);
      return;
    }
    if (this.questPanel.isOpen()) {
      this.questPanel.hide();
      this.hud.setActiveFeature(null);
      return;
    }
    if (!this.featurePanel.isOpen()) return;
    this.featurePanel.hide();
    this.hud.setActiveFeature(null);
  }

  currentFeature(): FeatureId | null {
    if (this.learningPanel.isOpen()) return 'learning';
    if (this.questPanel.isOpen()) return 'quest';
    return this.featurePanel.current();
  }

  openBuildPanel(focusId?: BuildingId): void {
    if (this.isBusy()) return;
    this.buildingPanel.hide();
    this.buildPanel.show(this.state, focusId);
  }

  closeBuildPanel(): void {
    this.buildPanel.hide();
  }

  openInfo(id: BuildingId): void {
    if (this.isBusy()) return;
    const def = BUILDING_BY_ID[id];
    if (!def) return;
    if (!def.fixed && buildingLevel(this.state, def) === 0) {
      this.buildPanel.show(this.state, id);
      return;
    }
    this.buildPanel.hide();
    this.buildingPanel.show(this.state, def);
  }

  closeInfo(): void {
    this.buildingPanel.hide();
  }

  openQuizPicker(): void {
    if (this.isBusy()) return;
    this.buildPanel.hide();
    this.buildingPanel.hide();
    this.quizPanel.showPicker(this.pickerTopics(), this.state.topic);
  }

  openSettings(): void {
    if (this.round || this.placement || this.tutorialPanel.isOpen() || this.settingsPanel.isOpen() || this.featurePanel.isOpen() || this.questPanel.isOpen() || this.learningPanel.isOpen()) return;
    this.buildPanel.hide();
    this.buildingPanel.hide();
    this.settingsPanel.show(this.state, bankInfo());
  }

  closeSettings(): void {
    this.settingsPanel.hide();
  }

  toggleReducedMotion(on: boolean): void {
    this.state = { ...this.state, settings: { ...this.state.settings, reducedMotion: on } };
    saveState(this.state, this.storage);
    this.applyReducedMotion();
    this.settingsPanel.render(this.state, bankInfo());
  }

  /** Reduced motion: no idle camera sway and short UI motion (CSS class on the page root). */
  private applyReducedMotion(): void {
    const on = this.state.settings.reducedMotion;
    this.world.setReducedMotion(on);
    document.documentElement.classList.toggle('reduce-motion', on);
  }

  replayTutorial(): void {
    this.settingsPanel.hide();
    this.state = { ...this.state, tutorialStep: 0 };
    saveState(this.state, this.storage);
    this.tutorialPanel.show(0);
  }

  /** Advance the welcome guide by one step. */
  tutorialNext(): void {
    if (!this.tutorialPanel.isOpen()) return;
    const next = Math.min(TUTORIAL_STEPS, this.state.tutorialStep + 1);
    this.state = { ...this.state, tutorialStep: next };
    saveState(this.state, this.storage);
    if (next >= TUTORIAL_STEPS) {
      this.tutorialPanel.hide();
    } else {
      this.tutorialPanel.show(next);
    }
  }

  /** Close the welcome guide. It does not show again on its own. */
  tutorialSkip(): void {
    if (!this.tutorialPanel.isOpen()) return;
    this.state = { ...this.state, tutorialStep: TUTORIAL_STEPS };
    saveState(this.state, this.storage);
    this.tutorialPanel.hide();
  }

  // ---------- Settings actions ----------

  /** Validates and installs a question bank file exported by the teacher platform. */
  importQuestions(text: string): ImportOutcome {
    const result = importQuestionText(text, this.storage);
    if (!result.ok) {
      const first = result.errors.slice(0, 3).join(' ');
      const more = result.errors.length > 3 ? ` (${result.errors.length - 3} more problems)` : '';
      return { ok: false, message: `The file was not imported. ${first}${more}` };
    }
    this.settingsPanel.render(this.state, bankInfo());
    return { ok: true, message: `Question file imported: ${result.count} questions are ready for new study rounds.` };
  }

  useBuiltInQuestions(): ImportOutcome {
    const info = useBuiltInBank(this.storage);
    this.settingsPanel.render(this.state, info);
    return { ok: true, message: `The built-in question bank is in use again (${info.count} questions).` };
  }

  /** Deletes all saved progress on this computer. The imported question file is kept. */
  resetProgress(): void {
    this.round = null;
    this.placement = null;
    this.world.endPlacement();
    this.quizPanel.hide();
    this.buildPanel.hide();
    this.buildingPanel.hide();
    this.settingsPanel.hide();
    this.featurePanel.hide();
    this.questPanel.hide();
    this.learningPanel.hide();
    this.hud.setActiveFeature(null);
    this.state = resetState(this.storage);
    this.quests.reset();
    resetQuestProgress(this.storage);
    this.learning.clearSession();
    this.learning.reset();
    this.questNotification.clear();
    this.world.resetAvatar();
    this.world.setCollectedCrystals(0);
    this.syncWorld();
    this.syncQuests();
    this.applyReducedMotion();
    this.tutorialPanel.show(0);
    this.hud.toast('Progress reset. Your island starts fresh.', 'info');
  }

  // ---------- Quests ----------

  private persistQuests(): void {
    saveQuestProgress(this.quests.progressState(), this.storage);
  }

  /** Refreshes the quest panel, HUD tracker, world markers and visible crystals. */
  private syncQuests(): void {
    const snapshot = this.quests.snapshot();
    this.questTracker.render(snapshot);
    this.questPanel.render(snapshot);
    this.world.setQuestMarkers(this.quests.markersNeeded());
    this.world.setCollectedCrystals(this.quests.collectedCount(KNOWLEDGE_CRYSTAL_TARGET_ID));
  }

  /** Accepts an available quest from the Quest Panel. */
  acceptQuest(id: string): boolean {
    const result = this.quests.accept(id);
    if (!result.ok || !result.quest) return false;
    this.persistQuests();
    this.questNotification.show({
      kind: 'accepted',
      key: `accepted-${id}`,
      title: 'Quest accepted',
      detail: result.quest.title,
    });
    this.syncQuests();
    return true;
  }

  /** Applies a real world event to active quests and sends the right notifications. */
  private applyQuestEvent(event: QuestEvent, crystalIndex?: number): boolean {
    if (!this.quests.canProgress(event)) return false;
    const result = this.quests.handleEvent(event);
    if (!result.changed) return false;
    this.persistQuests();
    if (event.type === 'collect' && crystalIndex !== undefined) this.world.collectCrystal(crystalIndex);
    for (const objective of result.objectiveCompleted) {
      this.questNotification.show({
        kind: 'objective',
        key: `objective-${objective.questId}-${objective.objectiveId}`,
        title: 'Objective complete',
        detail: objective.description,
      });
    }
    for (const completed of result.questCompleted) {
      this.questNotification.show({
        kind: 'quest',
        key: `quest-${completed.questId}`,
        title: 'Quest complete!',
        detail: completed.questTitle,
      });
      for (const unlocked of completed.unlocked) {
        this.questNotification.show({
          kind: 'unlock',
          key: `unlock-${unlocked.id}`,
          title: 'New quest unlocked',
          detail: unlocked.title,
        });
      }
    }
    this.syncQuests();
    return true;
  }

  private questTip(text: string): void {
    const now = performance.now();
    if (text === this.lastQuestHintText && now - this.lastQuestHintAt < 2500) return;
    this.lastQuestHintText = text;
    this.lastQuestHintAt = now;
    this.hud.toast(text, 'info');
  }

  /** Called by the world when the player clicks a quest NPC or collectible object. */
  handleQuestTarget(type: QuestObjectiveType, targetId: string, crystalIndex?: number): void {
    if (this.isBusy()) return;
    const event: QuestEvent = {
      type,
      targetId,
      ...(type === 'collect' ? { amount: 1 } : {}),
    };
    if (this.applyQuestEvent(event, crystalIndex)) return;
    if (type === 'collect') {
      this.questTip('Knowledge Crystals belong to the "Discover Knowledge" quest. Open Quest to check your goals.');
    } else if (targetId === ISLAND_GUIDE.id) {
      this.questTip('Island Guide: Check the Quest panel for your next adventure.');
    }
  }

  handleQuestHover(label: string | null): void {
    if (this.placement) return;
    this.hud.setTip(label);
  }

  /** Called by the world when the explorer avatar finishes walking to a point. */
  handleAvatarArrive(x: number, z: number): void {
    const location = locationAt(x, z);
    if (!location) return;
    this.applyQuestEvent({ type: 'reach-location', targetId: location.id });
  }

  /** Ground clicks place buildings in placement mode, otherwise the explorer walks there. */
  handleGroundClick(x: number, z: number): void {
    if (this.placement) {
      this.placementClick(x, z);
      return;
    }
    if (this.round || this.tutorialPanel.isOpen() || this.settingsPanel.isOpen() || this.featurePanel.isOpen() || this.questPanel.isOpen() || this.learningPanel.isOpen()) return;
    this.world.moveAvatarTo(x, z);
  }

  /** Quest state for the Quest Panel, tracker, checks and tests. */
  questInfo(): {
    quests: ReturnType<QuestManager['snapshot']>;
    progress: QuestProgressState;
    markers: string[];
    collectedCrystals: number;
    avatar: { x: number; z: number; moving: boolean };
  } {
    return {
      quests: this.quests.snapshot(),
      progress: this.quests.progressState(),
      markers: this.quests.markersNeeded(),
      collectedCrystals: this.world.collectedCrystals(),
      avatar: this.world.avatarSpot(),
    };
  }

  // ---------- Learning ----------

  private syncLearning(): void {
    this.learningPanel.render(this.learning.snapshot());
  }

  /** Learning state for the panel, checks and tests. */
  learningInfo(): LearningSnapshot & { panelOpen: boolean; currentQuestionAnswer: number | null } {
    const snapshot = this.learning.snapshot();
    const session = snapshot.session;
    const current = session && !snapshot.result ? session.questions[session.index] : undefined;
    return {
      ...snapshot,
      panelOpen: this.learningPanel.isOpen(),
      currentQuestionAnswer: current ? current.answer : null,
    };
  }

  learningOpenTopic(topicId: string): void {
    if (!this.learningPanel.isOpen()) return;
    if (!this.learning.startLesson(topicId)) return;
    this.syncLearning();
  }

  learningStartQuiz(topicId: string): void {
    if (!this.learningPanel.isOpen()) return;
    if (!this.learning.startQuiz(topicId)) return;
    this.syncLearning();
  }

  learningAnswer(choiceIndex: number): void {
    if (!this.learningPanel.isOpen()) return;
    if (!this.learning.answer(choiceIndex)) return;
    this.syncLearning();
  }

  learningNext(): void {
    if (!this.learningPanel.isOpen()) return;
    if (!this.learning.advance()) return;
    this.syncLearning();
  }

  learningRetry(): void {
    if (!this.learningPanel.isOpen()) return;
    if (!this.learning.retry()) return;
    this.syncLearning();
  }

  learningBackToTopics(): void {
    this.learning.clearSession();
    this.syncLearning();
  }

  learningMarkReviewed(mistakeId: string, reviewed: boolean): void {
    if (!this.learning.markMistakeReviewed(mistakeId, reviewed)) return;
    this.syncLearning();
  }

  learningResetProgress(): void {
    this.learning.reset();
    this.syncLearning();
    this.hud.toast('Learning progress reset.', 'info');
  }

  // ---------- Study ----------

  pickTopic(topic: string): void {
    const safe = hasTopic(topic) ? topic : 'mixed';
    this.state = { ...this.state, topic: safe };
    saveState(this.state, this.storage);
    this.startRound(safe);
  }

  startRound(topic: string = this.state.topic): void {
    if (this.round) return;
    const safe = hasTopic(topic) ? topic : 'mixed';
    this.state = { ...this.state, topic: safe };
    const questions = pickRoundQuestions(ROUND_SIZE, Math.random, safe, this.state.learning);
    if (questions.length === 0) {
      this.hud.toast('No questions found for this subject.', 'warn');
      this.quizPanel.hide();
      return;
    }
    this.round = {
      topic: safe,
      questions,
      index: 0,
      answered: false,
      correct: 0,
      newCorrect: 0,
      practiceCount: 0,
      rewards: { coins: 0, wood: 0, stone: 0, gems: 0, xp: 0 },
      mistakes: [],
    };
    this.buildPanel.hide();
    this.buildingPanel.hide();
    this.showCurrentQuestion();
  }

  answer(choice: number): void {
    const round = this.round;
    if (!round || round.answered) return;
    const question = round.questions[round.index]!;
    if (!Number.isInteger(choice) || choice < 0 || choice >= question.choices.length) return;
    round.answered = true;

    let rewardText = '';
    let practice = false;
    if (choice === question.answer) {
      round.correct += 1;
      const previousLevel = this.state.level;
      const result = applyCorrectAnswer(this.state, question.id, round.correct);
      const { state, score } = result;
      practice = result.practice;
      if (practice) round.practiceCount += 1;
      else round.newCorrect += 1;
      this.state = state;
      round.rewards.coins += score.coins;
      round.rewards.wood += score.wood;
      round.rewards.stone += score.stone;
      round.rewards.xp += score.xp;
      saveState(this.state, this.storage);
      this.refreshHud();
      this.handleLevelWorld(previousLevel);
      if (practice) {
        rewardText = `Practice: +${score.coins} coins   +${score.xp} XP`;
      } else {
        const parts = [`+${score.coins} coins`, `+${score.wood} wood`];
        if (score.stone > 0) parts.push(`+${score.stone} stone`);
        parts.push(`+${score.xp} XP`);
        rewardText = parts.join('   ');
      }
    } else {
      round.mistakes.push({ question, chosen: choice });
      this.state = applyWrongAnswer(this.state, question.id);
      saveState(this.state, this.storage);
      this.refreshHud();
    }

    this.quizPanel.showFeedback({
      question,
      index: round.index,
      total: round.questions.length,
      chosen: choice,
      rewardText,
      isLast: round.index === round.questions.length - 1,
      practice,
    });
  }

  nextQuestion(): void {
    const round = this.round;
    if (!round || !round.answered) return;
    const total = round.questions.length;
    if (round.index < total - 1) {
      round.index += 1;
      round.answered = false;
      this.showCurrentQuestion();
      return;
    }

    const gems = roundGemReward(round.correct, total, round.newCorrect);
    round.rewards.gems += gems;
    if (gems > 0) {
      this.state = { ...this.state, gems: this.state.gems + gems };
      saveState(this.state, this.storage);
      this.refreshHud();
    }
    this.quizPanel.showSummary({
      total,
      correct: round.correct,
      newCorrect: round.newCorrect,
      practiceCount: round.practiceCount,
      gems,
      rewards: round.rewards,
      mistakes: round.mistakes,
    });
  }

  finishRound(): void {
    this.round = null;
    this.quizPanel.hide();
    this.refreshHud();
  }

  pickAgain(): void {
    this.round = null;
    this.quizPanel.showPicker(this.pickerTopics(), this.state.topic);
  }

  /** Escape closes the open panel or cancels placement. */
  private readonly onKeyDown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape') return;
    if (this.placement) {
      event.preventDefault();
      this.cancelPlacement();
    } else if (this.buildingPanel.isOpen()) {
      this.closeInfo();
    } else if (this.buildPanel.isOpen()) {
      this.closeBuildPanel();
    } else if (this.learningPanel.isOpen() || this.questPanel.isOpen() || this.featurePanel.isOpen()) {
      this.closeFeature();
    } else if (this.settingsPanel.isOpen()) {
      this.closeSettings();
    } else if (this.tutorialPanel.isOpen()) {
      this.tutorialSkip();
    }
  };

  // ---------- Building ----------

  /** Starts placement mode for a new building. */
  requestPlacement(id: BuildingId): void {
    if (this.round || this.placement) return;
    const def = BUILDING_BY_ID[id];
    if (!def || def.fixed) return;
    if (buildingLevel(this.state, def) > 0) {
      this.purchaseUpgrade(id);
      return;
    }
    const blocker = purchaseBlocker(this.state, def);
    if (blocker) {
      this.failToast(def, blocker);
      return;
    }
    this.beginPlacement('building', def);
  }

  /** Starts placement mode for a decoration (tree, lamp, bench, flower bed). */
  requestDecorPlacement(id: DecorId): void {
    if (this.round || this.placement) return;
    const def = DECOR_BY_ID[id];
    if (!def) return;
    if (this.state.level < def.unlockLevel) {
      this.hud.toast(`${def.name} unlocks at level ${def.unlockLevel}.`, 'warn');
      return;
    }
    if (!canAfford(this.state, def.cost)) {
      this.hud.toast(`Not enough resources for ${def.name}. Study to earn more!`, 'warn');
      return;
    }
    this.beginPlacement('decor', def);
  }

  private beginPlacement(kind: 'building' | 'decor', def: BuildingDef | DecorDef): void {
    const blockers = this.world.getBlockers();
    const spot = findFreeSpot(def, this.state, blockers);
    if (!spot) {
      this.hud.toast(`There is no free spot for ${def.name} now.`, 'warn');
      return;
    }
    this.buildPanel.hide();
    this.buildingPanel.hide();
    const issue = spotIssue(spot.x, spot.z, def, this.state, blockers, kind === 'building' ? def.id : undefined);
    this.placement = { kind, def, x: spot.x, z: spot.z, valid: issue === null, issue };
    this.world.startPlacement(def);
    this.hud.setPlacement(true, def.name);
    this.world.updatePlacement(spot, issue === null);
    this.hud.setPlacementState(issue === null, issue ? PLACEMENT_ISSUE_TEXT[issue] : '');
  }

  /** Moves the placement preview to the ground point under the pointer. */
  updatePlacement(x: number, z: number): void {
    const placement = this.placement;
    if (!placement) return;
    const issue = spotIssue(
      x,
      z,
      placement.def,
      this.state,
      this.world.getBlockers(),
      placement.kind === 'building' ? placement.def.id : undefined,
    );
    placement.x = x;
    placement.z = z;
    placement.issue = issue;
    placement.valid = issue === null;
    this.world.updatePlacement({ x, z, rotY: placement.def.plot.rotY }, placement.valid);
    this.hud.setPlacementState(placement.valid, issue ? PLACEMENT_ISSUE_TEXT[issue] : '');
  }

  /** A click on the island while in placement mode. Resources are spent only on success. */
  placementClick(x: number, z: number): void {
    const placement = this.placement;
    if (!placement) return;
    this.updatePlacement(x, z);
    const issue = placement.issue;
    if (issue) {
      this.issueToast(PLACEMENT_ISSUE_TEXT[issue]);
      return;
    }
    const pos: Spot = { x, z, rotY: placement.def.plot.rotY };
    if (placement.kind === 'decor') {
      const def = placement.def as DecorDef;
      const result = purchaseDecor(this.state, def, pos);
      if (!result.ok) {
        this.hud.toast(
          result.reason === 'spot'
            ? `Choose a free spot on the island for ${def.name}.`
            : `Not enough resources for ${def.name}. Study to earn more!`,
          'warn',
        );
        this.cancelPlacement();
        return;
      }
      this.placement = null;
      this.world.endPlacement();
      this.hud.setPlacement(false);
      this.applyDecorPurchase(def, result.state, pos);
      return;
    }
    const def = placement.def as BuildingDef;
    const result = purchaseBuilding(this.state, def, pos);
    if (!result.ok) {
      this.failToast(def, result.reason ?? 'cost');
      this.cancelPlacement();
      return;
    }
    this.placement = null;
    this.world.endPlacement();
    this.hud.setPlacement(false);
    this.applyPurchase(def, result, pos);
  }

  cancelPlacement(): void {
    if (!this.placement) return;
    this.placement = null;
    this.world.endPlacement();
    this.hud.setPlacement(false);
    this.refreshMarkers();
  }

  /** Builds the next level of a built (or fixed) building, or explains why it is not possible. */
  purchaseUpgrade(id: BuildingId): boolean {
    const def = BUILDING_BY_ID[id];
    if (!def) return false;
    const wasNew = buildingLevel(this.state, def) === 0 && !def.fixed;
    const result = purchaseBuilding(this.state, def, wasNew ? spotOf(this.state, def) : undefined);
    if (!result.ok) {
      this.failToast(def, result.reason ?? 'cost');
      return false;
    }
    this.applyPurchase(def, result, wasNew ? spotOf(this.state, def) : undefined);
    return true;
  }

  // ---------- Debug helpers (dev hook only) ----------

  /** Current saved state (used by the dev hook for checks). */
  getState(): GameState {
    return this.state;
  }

  debugGrant(reward: Partial<Record<ResourceKey, number>>): void {
    const next: GameState = { ...this.state };
    for (const key of ['coins', 'wood', 'stone', 'gems'] as const) {
      const amount = reward[key];
      if (typeof amount === 'number' && Number.isFinite(amount) && amount > 0) {
        next[key] += amount;
      }
    }
    this.state = next;
    saveState(this.state, this.storage);
    this.refreshHud();
    this.buildPanel.render(this.state);
    this.buildingPanel.render(this.state);
  }

  debugSetLevel(level: number): void {
    const clean = Math.max(1, Math.floor(level));
    this.state = { ...this.state, level: clean };
    saveState(this.state, this.storage);
    this.world.restoreZones(clean);
    this.refreshMarkers();
    this.refreshHud();
    this.buildPanel.render(this.state);
    this.buildingPanel.render(this.state);
  }

  /** Builds a placeable building at a spot without mouse input. Used by checks. */
  debugBuildAt(id: BuildingId, x: number, z: number): string {
    const def = BUILDING_BY_ID[id];
    if (!def || def.fixed) return 'unknown';
    if (buildingLevel(this.state, def) > 0) return 'built';
    const issue = spotIssue(x, z, def, this.state, this.world.getBlockers(), def.id);
    if (issue) return issue;
    const pos: Spot = { x, z, rotY: def.plot.rotY };
    const result = purchaseBuilding(this.state, def, pos);
    if (!result.ok) return result.reason ?? 'cost';
    this.applyPurchase(def, result, pos);
    return 'ok';
  }

  /** Places a decoration at a spot without mouse input. Used by checks. */
  debugPlaceDecor(id: DecorId, x: number, z: number): string {
    const def = DECOR_BY_ID[id];
    if (!def) return 'unknown';
    if (this.state.level < def.unlockLevel) return 'locked';
    if (!canAfford(this.state, def.cost)) return 'cost';
    const issue = spotIssue(x, z, def, this.state, this.world.getBlockers());
    if (issue) return issue;
    const pos: Spot = { x, z, rotY: def.plot.rotY };
    const result = purchaseDecor(this.state, def, pos);
    if (!result.ok) return result.reason ?? 'cost';
    this.applyDecorPurchase(def, result.state, pos);
    return 'ok';
  }

  /** Correct answer index of the open question (used by the dev hook for checks). */
  currentQuizAnswer(): number | null {
    const round = this.round;
    if (!round) return null;
    return round.questions[round.index]?.answer ?? null;
  }

  /** Info about the open round (used by checks). */
  roundInfo(): { topic: string; index: number; total: number; correct: number; newCorrect: number; practiceCount: number } | null {
    const round = this.round;
    if (!round) return null;
    return {
      topic: round.topic,
      index: round.index,
      total: round.questions.length,
      correct: round.correct,
      newCorrect: round.newCorrect,
      practiceCount: round.practiceCount,
    };
  }

  /** Current placement mode info (used by checks). */
  placementInfo(): { kind: 'building' | 'decor'; id: string; x: number; z: number; valid: boolean; issue: PlacementIssue | null } | null {
    if (!this.placement) return null;
    const p = this.placement;
    return { kind: p.kind, id: p.def.id, x: p.x, z: p.z, valid: p.valid, issue: p.issue };
  }

  /** A free spot for a building (used by checks). */
  freeSpotFor(id: BuildingId): Spot | null {
    const def = BUILDING_BY_ID[id];
    if (!def || def.fixed) return null;
    return findFreeSpot(def, this.state, this.world.getBlockers());
  }

  /** A free spot for a decoration (used by checks). */
  freeDecorSpot(id: DecorId): Spot | null {
    const def = DECOR_BY_ID[id];
    if (!def) return null;
    return findFreeSpot(def, this.state, this.world.getBlockers());
  }

  bank(): BankInfo {
    return bankInfo();
  }

  // ---------- Internals ----------

  private applyDecorPurchase(def: DecorDef, nextState: GameState, pos: Spot): void {
    this.state = nextState;
    saveState(this.state, this.storage);
    this.world.addDecor(def.id, pos, true);
    this.refreshHud();
    this.refreshMarkers();
    this.buildPanel.render(this.state);
    this.hud.toast(`${def.name} placed!`, 'good');
  }

  private applyPurchase(def: BuildingDef, result: ReturnType<typeof purchaseBuilding>, position?: Spot): void {
    const previousLevel = this.state.level;
    this.state = result.state;
    saveState(this.state, this.storage);
    const level = buildingLevel(this.state, def);
    const newBuild = !def.fixed && level === 1 && position !== undefined;
    if (def.fixed) {
      this.world.setCastleLevel(level, true);
    } else {
      this.world.setBuilding(def.id, level, spotOf(this.state, def), true);
    }
    this.handleLevelWorld(previousLevel);
    this.refreshHud();
    this.refreshMarkers();
    this.buildPanel.render(this.state);
    this.buildingPanel.render(this.state);
    this.hud.toast(
      newBuild ? `${def.name} built! +${BUILD_XP} XP` : `${def.name} upgraded to level ${level}! +${BUILD_XP} XP`,
      'good',
    );
    if (result.levelsGained > 0) this.announceLevelUp();
  }

  /** Updates decorations and zones for the new student level and announces new areas. */
  private handleLevelWorld(previousLevel: number): void {
    const newZones = this.world.setStudentLevel(this.state.level);
    for (const zone of newZones) {
      this.hud.toast(`New area unlocked: ${zone}!`, 'good');
    }
    if (this.state.level !== previousLevel) {
      this.world.celebrate(new THREE.Vector3(0, 4.6, -3.8), 'confetti');
    }
  }

  private reconcilePositions(): boolean {
    let changed = false;
    const blockers = this.world.getBlockers();
    for (const def of PLACEABLE_DEFS) {
      if ((this.state.buildings[def.id] ?? 0) <= 0) continue;
      if (this.state.positions[def.id]) continue;
      let pos: Spot | null =
        spotIssue(def.plot.x, def.plot.z, def, this.state, blockers, def.id) === null ? { ...def.plot } : null;
      if (!pos) pos = findFreeSpot(def, this.state, blockers);
      if (!pos) pos = { ...def.plot };
      this.state = { ...this.state, positions: { ...this.state.positions, [def.id]: pos } };
      changed = true;
    }
    return changed;
  }

  private refreshHud(): void {
    this.hud.setState(this.state);
    this.hud.setNextUnlock(this.nextUnlockText());
  }

  private refreshMarkers(): void {
    const blockers = this.world.getBlockers();
    for (const def of PLACEABLE_DEFS) {
      const built = (this.state.buildings[def.id] ?? 0) > 0;
      const free = spotIssue(def.plot.x, def.plot.z, def, this.state, blockers, def.id) === null;
      this.world.setMarkerEnabled(def.id, !built && free);
    }
  }

  private nextUnlockText(): string {
    let bestLevel = Infinity;
    let bestText = '';
    const consider = (level: number, text: string): void => {
      if (level > this.state.level && level < bestLevel) {
        bestLevel = level;
        bestText = text;
      }
    };
    for (const def of PLACEABLE_DEFS) {
      if ((this.state.buildings[def.id] ?? 0) === 0) consider(def.unlockLevel, `${def.name} at level ${def.unlockLevel}`);
    }
    for (const zone of ZONES) consider(zone.unlockLevel, `${zone.name} at level ${zone.unlockLevel}`);
    for (const decor of DECOR_DEFS) {
      const placed = (this.state.decorations[decor.id] ?? []).length;
      if (placed === 0) consider(decor.unlockLevel, `${decor.name} at level ${decor.unlockLevel}`);
    }
    if (bestText === '') return 'All buildings and areas unlocked!';
    return `Next: ${bestText}`;
  }

  private pickerTopics(): PickerTopic[] {
    return TOPICS.map((topic) => ({ id: topic.id, name: topic.name, count: topicCount(topic.id) }));
  }

  private showCurrentQuestion(): void {
    const round = this.round;
    if (!round) return;
    const question = round.questions[round.index]!;
    this.quizPanel.showQuestion(question, round.index, round.questions.length);
  }

  private announceLevelUp(): void {
    this.hud.toast(
      `Level up! You reached level ${this.state.level}. +${LEVEL_UP_COINS} coins and +${LEVEL_UP_GEMS} gem.`,
      'good',
    );
  }

  private failToast(def: BuildingDef, reason: BuildFailure): void {
    if (reason === 'locked') {
      this.hud.toast(`${def.name} unlocks at level ${def.unlockLevel}.`, 'warn');
    } else if (reason === 'max-level') {
      this.hud.toast(`${def.name} is already at the top level (${MAX_BUILDING_LEVEL}).`, 'info');
    } else if (reason === 'spot') {
      this.hud.toast(`Choose a free spot on the island for ${def.name}.`, 'warn');
    } else {
      this.hud.toast(`Not enough resources for ${def.name}. Study to earn more!`, 'warn');
    }
  }

  private issueToast(text: string): void {
    const now = performance.now();
    if (text === this.lastIssueText && now - this.lastIssueAt < 1400) return;
    this.lastIssueText = text;
    this.lastIssueAt = now;
    this.hud.toast(text, 'warn');
  }

  /** Called by the world when the pointer moves over a building or an empty site. */
  hoverBuilding(id: BuildingId | null): void {
    if (!id || this.placement) {
      this.hud.setTip(null);
      return;
    }
    const def = BUILDING_BY_ID[id];
    const level = buildingLevel(this.state, def);
    if (level > 0) {
      this.hud.setTip(`${def.name} · Level ${level} · click for info`);
    } else if (this.state.level < def.unlockLevel) {
      this.hud.setTip(`${def.name} · unlocks at level ${def.unlockLevel}`);
    } else {
      this.hud.setTip(`${def.name} · click to build`);
    }
  }
}
