import '@/styles.css';
import '@/hud.css';
import '@/quests.css';
import '@/learning.css';
import { LearningPanel } from '@/learning/components/LearningPanel';
import { bankInfo, initBank } from '@/core/bankStore';
import type { BuildingId, DecorId, ResourceKey } from '@/core/types';
import { GameController } from '@/game/controller';
import { World } from '@/game/world';
import { BuildingPanel } from '@/ui/buildingPanel';
import { BuildPanel } from '@/ui/buildPanel';
import type { FeatureId } from '@/ui/featureScreens';
import { Hud } from '@/ui/hud';
import { FeaturePanel } from '@/ui/placeholderPanel';
import { QuizPanel } from '@/ui/quizPanel';
import { QuestNotification } from '@/ui/quests/QuestNotification';
import { QuestPanel } from '@/ui/quests/QuestPanel';
import { QuestTracker } from '@/ui/quests/QuestTracker';
import { SettingsPanel } from '@/ui/settingsPanel';
import { TutorialPanel } from '@/ui/tutorial';

function showFatal(message: string): void {
  const root = document.getElementById('ui') ?? document.body;
  root.replaceChildren();
  const box = document.createElement('div');
  box.className = 'fatal';
  box.textContent = message;
  root.append(box);
}

function boot(): void {
  const canvas = document.getElementById('scene');
  const uiRoot = document.getElementById('ui');
  if (!(canvas instanceof HTMLCanvasElement) || !uiRoot) {
    throw new Error('The page needs a #scene canvas and a #ui element.');
  }

  // Pick the question bank: imported teacher file (if saved and valid) or the built-in bank.
  initBank();

  let controller: GameController | undefined;

  const hud = new Hud(uiRoot, {
    onStudy: () => controller?.openQuizPicker(),
    onBuild: () => controller?.openBuildPanel(),
    onQuest: () => controller?.openFeature('quest'),
    onNavigate: (id) => controller?.openFeature(id),
    onCancelPlacement: () => controller?.cancelPlacement(),
    onSettings: () => controller?.openSettings(),
  });

  const featurePanel = new FeaturePanel(uiRoot, {
    onClose: () => controller?.closeFeature(),
  });

  const questNotification = new QuestNotification(hud.toastHost());
  const questPanel = new QuestPanel(uiRoot, {
    onAccept: (id) => controller?.acceptQuest(id),
    onClose: () => controller?.closeFeature(),
  });
  const questTracker = new QuestTracker(uiRoot);
  const learningPanel = new LearningPanel(uiRoot, {
    onClose: () => controller?.closeFeature(),
    onOpenTopic: (topicId) => controller?.learningOpenTopic(topicId),
    onStartQuiz: (topicId) => controller?.learningStartQuiz(topicId),
    onAnswer: (index) => controller?.learningAnswer(index),
    onNext: () => controller?.learningNext(),
    onRetry: () => controller?.learningRetry(),
    onBackToTopics: () => controller?.learningBackToTopics(),
    onMarkReviewed: (id, reviewed) => controller?.learningMarkReviewed(id, reviewed),
    onResetProgress: () => controller?.learningResetProgress(),
  });

  const buildPanel = new BuildPanel(uiRoot, {
    onPlace: (id) => controller?.requestPlacement(id),
    onPlaceDecor: (id) => controller?.requestDecorPlacement(id),
    onUpgrade: (id) => controller?.purchaseUpgrade(id),
    onInfo: (id) => controller?.openInfo(id),
    onClose: () => controller?.closeBuildPanel(),
  });

  const buildingPanel = new BuildingPanel(uiRoot, {
    onUpgrade: (id) => controller?.purchaseUpgrade(id),
    onClose: () => controller?.closeInfo(),
  });

  const quizPanel = new QuizPanel(uiRoot, {
    onPickTopic: (topic) => controller?.pickTopic(topic),
    onAnswer: (index) => controller?.answer(index),
    onNext: () => controller?.nextQuestion(),
    onPickAgain: () => controller?.pickAgain(),
    onFinish: () => controller?.finishRound(),
    onClose: () => controller?.finishRound(),
  });

  const tutorialPanel = new TutorialPanel(uiRoot, {
    onNext: () => controller?.tutorialNext(),
    onSkip: () => controller?.tutorialSkip(),
  });

  const settingsPanel = new SettingsPanel(uiRoot, {
    onClose: () => controller?.closeSettings(),
    onToggleReducedMotion: (on) => controller?.toggleReducedMotion(on),
    onReplayTutorial: () => controller?.replayTutorial(),
    onImportQuestions: (text) => controller?.importQuestions(text) ?? { ok: false, message: 'The game is not ready.' },
    onUseBuiltInQuestions: () => controller?.useBuiltInQuestions() ?? { ok: false, message: 'The game is not ready.' },
    onResetProgress: () => controller?.resetProgress(),
  });

  const world = new World(canvas, {
    onBuildingClick: (id) => controller?.openInfo(id),
    onBuildingHover: (id) => controller?.hoverBuilding(id),
    onGroundMove: (x, z) => controller?.updatePlacement(x, z),
    onGroundClick: (x, z) => controller?.handleGroundClick(x, z),
    onPlacementCancel: () => controller?.cancelPlacement(),
    onQuestTarget: (type, targetId, crystalIndex) => controller?.handleQuestTarget(type, targetId, crystalIndex),
    onQuestHover: (label) => controller?.handleQuestHover(label),
    onAvatarArrive: (x, z) => controller?.handleAvatarArrive(x, z),
  });

  controller = new GameController(
    world,
    hud,
    buildPanel,
    buildingPanel,
    quizPanel,
    tutorialPanel,
    settingsPanel,
    featurePanel,
    questPanel,
    questTracker,
    questNotification,
    learningPanel,
  );
  controller.start();

  // Render loop
  let last = performance.now();
  let elapsed = 0;
  const frame = (now: number): void => {
    const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
    last = now;
    elapsed += dt;
    world.update(dt, elapsed);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  window.addEventListener('resize', () => world.resize());

  // Dev-only hook for automated checks. Not part of the production build.
  if (import.meta.env.DEV) {
    (window as unknown as Record<string, unknown>).__studyIsland = {
      state: () => controller?.getState(),
      grant: (reward: Partial<Record<ResourceKey, number>>) => controller?.debugGrant(reward),
      build: (id: BuildingId) => controller?.purchaseUpgrade(id),
      buildAt: (id: BuildingId, x: number, z: number) => controller?.debugBuildAt(id, x, z),
      placeDecor: (id: DecorId, x: number, z: number) => controller?.debugPlaceDecor(id, x, z),
      decorCount: () => world.decorCount(),
      setLevel: (level: number) => controller?.debugSetLevel(level),
      freeSpot: (id: BuildingId) => controller?.freeSpotFor(id),
      freeDecorSpot: (id: DecorId) => controller?.freeDecorSpot(id),
      placement: () => controller?.placementInfo(),
      plotPoint: (id: BuildingId) => world.projectBuilding(id),
      sitePoint: (id: BuildingId) => world.projectSite(id),
      pointAt: (x: number, z: number, y = 0) => world.projectPoint(x, z, y),
      worldSpot: (id: BuildingId) => world.buildingSpot(id),
      view: () => world.islandCamera.view(),
      startRound: (topic?: string) => controller?.startRound(topic),
      pickTopic: (topic: string) => controller?.pickTopic(topic),
      quizAnswer: () => controller?.currentQuizAnswer(),
      round: () => controller?.roundInfo(),
      answer: (index: number) => controller?.answer(index),
      next: () => controller?.nextQuestion(),
      finish: () => controller?.finishRound(),
      bank: () => (controller ? controller.bank() : bankInfo()),
      importQuestions: (text: string) => controller?.importQuestions(text),
      openFeature: (id: FeatureId) => controller?.openFeature(id),
      closeFeature: () => controller?.closeFeature(),
      currentFeature: () => controller?.currentFeature(),
      quests: () => controller?.questInfo(),
      learning: () => controller?.learningInfo(),
      acceptQuest: (id: string) => controller?.acceptQuest(id),
      questPoint: (name: string) => world.projectQuestTarget(name),
      avatar: () => world.avatarSpot(),
    };
  }
}

try {
  boot();
} catch (error) {
  console.error(error);
  showFatal(`The 3D island could not start: ${error instanceof Error ? error.message : String(error)}`);
}
