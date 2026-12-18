import React, { useState, useEffect, useCallback } from 'react';
import { STAGES } from './data/patternData.js';
import { setMuted, stopNarration } from './audio.js';
import { TopNav } from './components/TopNav.jsx';
import { IntroStage } from './stages/IntroStage.jsx';
import { WonderStage } from './stages/WonderStage.jsx';
import { StoryStage } from './stages/StoryStage.jsx';
import { ExploreStage } from './stages/ExploreStage.jsx';
import { LearnStage } from './stages/LearnStage.jsx';
import { PracticeStage } from './stages/PracticeStage.jsx';
import { ChallengeStage } from './stages/ChallengeStage.jsx';
import { CelebrationStage } from './stages/CelebrationStage.jsx';

const STORAGE_KEY = 'magical_number_pattern_adventure_v2';

const DEFAULT_PROGRESS = {
  highestUnlockedIndex: 0, // 0 = only Wonder unlocked initially
  completedStages: {},
  worldResults: Array(10).fill(null),
  xp: 0,
  challengeStars: 0,
  lastStage: 'intro'
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    const highest = Number.isInteger(parsed.highestUnlockedIndex)
      ? Math.max(0, Math.min(STAGES.length - 1, parsed.highestUnlockedIndex))
      : 0;
    const lastStageValid =
      parsed.lastStage === 'intro' ||
      STAGES.findIndex(s => s.key === parsed.lastStage) <= highest;

    const worldResults =
      Array.isArray(parsed.worldResults) && parsed.worldResults.length === 10
        ? parsed.worldResults
        : Array(10).fill(null);

    return {
      highestUnlockedIndex: highest,
      completedStages: parsed.completedStages || {},
      worldResults,
      xp: Number(parsed.xp) || 0,
      challengeStars: Number(parsed.challengeStars) || 0,
      lastStage: lastStageValid ? parsed.lastStage : 'intro'
    };
  } catch (e) {
    return DEFAULT_PROGRESS;
  }
}

export function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [view, setView] = useState(() => loadProgress().lastStage || 'intro');
  const [muted, setMutedState] = useState(false);
  const [storySlideInfo, setStorySlideInfo] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          ...progress,
          lastStage: view
        })
      );
    } catch (e) {
      // Ignore storage quota errors
    }
  }, [progress, view]);

  const toggleMute = () => {
    setMutedState(m => {
      const nextMuted = !m;
      setMuted(nextMuted);
      return nextMuted;
    });
  };

  // Strict sequential stage navigation guard — immediately halts skipped audio
  const goToStage = useCallback(
    (stageKey) => {
      if (stageKey === 'intro') {
        stopNarration();
        setStorySlideInfo(null);
        setView('intro');
        return;
      }

      const idx = STAGES.findIndex(s => s.key === stageKey);
      if (idx === -1 || idx > progress.highestUnlockedIndex) {
        return; // Locked stage cannot be opened
      }

      stopNarration();
      if (stageKey !== 'story') setStorySlideInfo(null);

      if (stageKey === 'celebration') {
        setProgress(prev => ({
          ...prev,
          completedStages: { ...prev.completedStages, celebration: true }
        }));
      }

      setView(stageKey);
    },
    [progress.highestUnlockedIndex]
  );

  const completeStage = useCallback((stageKey, bonusXp = 0) => {
    const idx = STAGES.findIndex(s => s.key === stageKey);
    if (idx === -1) return;

    setProgress(prev => {
      const alreadyDone = Boolean(prev.completedStages[stageKey]);
      const nextHighest = Math.max(
        prev.highestUnlockedIndex,
        Math.min(idx + 1, STAGES.length - 1)
      );
      return {
        ...prev,
        highestUnlockedIndex: nextHighest,
        completedStages: {
          ...prev.completedStages,
          [stageKey]: true
        },
        xp: prev.xp + (alreadyDone ? 0 : bonusXp)
      };
    });
  }, []);

  const addXp = useCallback((amount) => {
    setProgress(prev => ({ ...prev, xp: prev.xp + amount }));
  }, []);

  const saveWorldResult = useCallback((worldIdx, stars) => {
    setProgress(prev => {
      const next = [...prev.worldResults];
      next[worldIdx] = Math.max(next[worldIdx] || 0, stars);
      return { ...prev, worldResults: next };
    });
  }, []);

  const resetAllProgress = () => {
    stopNarration();
    setStorySlideInfo(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    setProgress(DEFAULT_PROGRESS);
    setView('intro');
  };

  const handleStartOrContinue = () => {
    const targetStage = STAGES[Math.min(progress.highestUnlockedIndex, STAGES.length - 1)].key;
    goToStage(targetStage);
  };

  return (
    <div className="app-container w-full min-h-screen">
      {view !== 'intro' && (
        <TopNav
          activeStage={view}
          completedStages={progress.completedStages}
          highestUnlockedIndex={progress.highestUnlockedIndex}
          xp={progress.xp}
          muted={muted}
          onToggleMute={toggleMute}
          onHome={() => goToStage('intro')}
          onReset={resetAllProgress}
          onSelectStage={goToStage}
          slideInfo={view === 'story' ? storySlideInfo : null}
        />
      )}

      <main className="flex-1 flex flex-col relative">
        {view === 'intro' && (
          <IntroStage
            completedStages={progress.completedStages}
            highestUnlockedIndex={progress.highestUnlockedIndex}
            xp={progress.xp}
            muted={muted}
            onToggleMute={toggleMute}
            onStartOrContinue={handleStartOrContinue}
            onSelectStage={goToStage}
            onResetProgress={resetAllProgress}
          />
        )}

        {view === 'wonder' && (
          <WonderStage
            muted={muted}
            alreadyCompleted={Boolean(progress.completedStages.wonder)}
            onComplete={() => completeStage('wonder', 20)}
            onGoNext={() => goToStage('story')}
          />
        )}

        {view === 'story' && (
          <StoryStage
            muted={muted}
            alreadyCompleted={Boolean(progress.completedStages.story)}
            onSlideChange={(current, total) => setStorySlideInfo({ current, total })}
            onComplete={() => completeStage('story', 25)}
            onGoNext={() => goToStage('explore')}
          />
        )}

        {view === 'explore' && (
          <ExploreStage
            muted={muted}
            alreadyCompleted={Boolean(progress.completedStages.explore)}
            onComplete={() => completeStage('explore', 25)}
            onGoNext={() => goToStage('learn')}
          />
        )}

        {view === 'learn' && (
          <LearnStage
            muted={muted}
            alreadyCompleted={Boolean(progress.completedStages.learn)}
            onComplete={() => completeStage('learn', 30)}
            onGoNext={() => goToStage('practice')}
          />
        )}

        {view === 'practice' && (
          <PracticeStage
            muted={muted}
            worldResults={progress.worldResults}
            onSaveWorldResult={saveWorldResult}
            onAllWorldsDone={() => completeStage('practice', 50)}
            onAddXp={addXp}
            onGoNext={() => goToStage('challenge')}
          />
        )}

        {view === 'challenge' && (
          <ChallengeStage
            muted={muted}
            alreadyCompleted={Boolean(progress.completedStages.challenge)}
            onAddXp={addXp}
            onComplete={(stars) => {
              setProgress(prev => ({
                ...prev,
                challengeStars: Math.max(prev.challengeStars, stars),
                highestUnlockedIndex: Math.max(prev.highestUnlockedIndex, 6),
                completedStages: {
                  ...prev.completedStages,
                  challenge: true
                }
              }));
            }}
            onGoNext={() => goToStage('celebration')}
          />
        )}

        {view === 'celebration' && (
          <CelebrationStage
            xp={progress.xp}
            stars={progress.challengeStars || 3}
            completedStages={progress.completedStages}
            muted={muted}
            onReplayStage={goToStage}
            onResetAll={resetAllProgress}
          />
        )}
      </main>
    </div>
  );
}
