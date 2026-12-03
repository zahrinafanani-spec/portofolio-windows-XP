import React, { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine } from '../../utils/sound';

type GamePhase = 'READY' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

interface FallingStar {
  id: number;
  xPct: number; // 6 to 94
  yPct: number; // 0 to 100
  speed: number; // % per second
}

interface PixelCatchWindowProps {
  isWindowHidden: boolean;
}

const GAME_DURATION = 30;
const PLAYER_WIDTH_PCT = 16;

export const PixelCatchWindow: React.FC<PixelCatchWindowProps> = ({
  isWindowHidden,
}) => {
  const [phase, setPhase] = useState<GamePhase>('READY');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [playerX, setPlayerX] = useState(50);
  const [stars, setStars] = useState<FallingStar[]>([]);

  const playfieldRef = useRef<HTMLDivElement | null>(null);
  const keysPressedRef = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });
  const playerXRef = useRef(50);
  const starsRef = useRef<FallingStar[]>([]);
  const scoreRef = useRef(0);
  const timeLeftRef = useRef(GAME_DURATION);
  const nextStarIdRef = useRef(1);
  const spawnAccumRef = useRef(0);
  const phaseRef = useRef<GamePhase>('READY');

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  // Automatically pause when window is minimized or document hidden
  useEffect(() => {
    if (isWindowHidden && phaseRef.current === 'PLAYING') {
      setPhase('PAUSED');
    }
  }, [isWindowHidden]);

  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && phaseRef.current === 'PLAYING') {
        setPhase('PAUSED');
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const resetAndStart = useCallback(() => {
    soundEngine.playClick();
    playerXRef.current = 50;
    starsRef.current = [];
    scoreRef.current = 0;
    timeLeftRef.current = GAME_DURATION;
    spawnAccumRef.current = 0.55;

    setPlayerX(50);
    setStars([]);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setPhase('PLAYING');
  }, []);

  const togglePause = useCallback(() => {
    soundEngine.playClick();
    setPhase((prev) => {
      if (prev === 'PLAYING') return 'PAUSED';
      if (prev === 'PAUSED') return 'PLAYING';
      return prev;
    });
  }, []);

  // Keyboard controls: Left Arrow, Right Arrow, A, D
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isWindowHidden) return;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysPressedRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysPressedRef.current.right = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysPressedRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysPressedRef.current.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [isWindowHidden]);

  // Main requestAnimationFrame loop during PLAYING
  useEffect(() => {
    if (phase !== 'PLAYING' || isWindowHidden) return;

    let rafId = 0;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      // Update countdown
      const nextTime = Math.max(0, timeLeftRef.current - dt);
      timeLeftRef.current = nextTime;
      setTimeLeft(Math.ceil(nextTime));

      if (nextTime <= 0) {
        soundEngine.playGameOver();
        setBestScore((b) => Math.max(b, scoreRef.current));
        setPhase('GAME_OVER');
        return;
      }

      // Move player
      const moveSpeed = 68; // % width per second
      let nextX = playerXRef.current;
      if (keysPressedRef.current.left) nextX -= moveSpeed * dt;
      if (keysPressedRef.current.right) nextX += moveSpeed * dt;
      const halfW = PLAYER_WIDTH_PCT / 2;
      nextX = Math.max(halfW, Math.min(100 - halfW, nextX));
      playerXRef.current = nextX;
      setPlayerX(nextX);

      // Gentle progressive difficulty as elapsed time grows
      const elapsed = GAME_DURATION - nextTime;
      const difficultyFactor = 1 + (elapsed / GAME_DURATION) * 0.55;
      const spawnInterval = Math.max(0.45, 0.85 - (elapsed / GAME_DURATION) * 0.3);

      spawnAccumRef.current += dt;
      const nextStars = [...starsRef.current];
      if (spawnAccumRef.current >= spawnInterval) {
        spawnAccumRef.current = 0;
        nextStars.push({
          id: nextStarIdRef.current++,
          xPct: 8 + Math.random() * 84,
          yPct: -4,
          speed: (28 + Math.random() * 14) * difficultyFactor,
        });
      }

      // Advance stars & check collisions with catcher bar (y ~ 84%..92%)
      const surviving: FallingStar[] = [];
      let caughtCount = 0;
      for (const s of nextStars) {
        const ny = s.yPct + s.speed * dt;
        const inCatchBand = ny >= 80 && ny <= 92;
        const withinBasket = Math.abs(s.xPct - nextX) <= PLAYER_WIDTH_PCT * 0.62;
        if (inCatchBand && withinBasket) {
          caughtCount += 1;
        } else if (ny < 103) {
          surviving.push({ ...s, yPct: ny });
        }
      }

      if (caughtCount > 0) {
        scoreRef.current += caughtCount * 10;
        setScore(scoreRef.current);
        soundEngine.playCatch();
      }

      starsRef.current = surviving;
      setStars(surviving);

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [phase, isWindowHidden]);

  const handlePointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (phase !== 'PLAYING' || !playfieldRef.current) return;
    if (e.buttons === 0 && e.pointerType === 'mouse') return;
    const rect = playfieldRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 100;
    const halfW = PLAYER_WIDTH_PCT / 2;
    const clamped = Math.max(halfW, Math.min(100 - halfW, relX));
    playerXRef.current = clamped;
    setPlayerX(clamped);
  };

  const holdMoveStart = (dir: 'left' | 'right') => {
    keysPressedRef.current[dir] = true;
  };
  const holdMoveEnd = (dir: 'left' | 'right') => {
    keysPressedRef.current[dir] = false;
  };

  return (
    <div className="flex h-full flex-col bg-[#ECE9D8] text-[#1A1A1A] select-none">
      {/* Arcade HUD Bar */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#ACA899] bg-[#ECE9D8] px-3 py-2 text-xs">
        <div className="flex items-center gap-4 tabular-nums">
          <div>
            <span className="text-[#595750]">Score: </span>
            <span className="font-bold text-[#0D2E6B]">{score}</span>
          </div>
          <div>
            <span className="text-[#595750]">Time: </span>
            <span
              className={`font-bold ${
                timeLeft <= 5 && phase === 'PLAYING'
                  ? 'text-[#C92A1D]'
                  : 'text-[#1F6E14]'
              }`}
            >
              {timeLeft}s
            </span>
          </div>
          <div>
            <span className="text-[#595750]">Best: </span>
            <span className="font-bold text-[#8F5D00]">{bestScore}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {phase === 'READY' && (
            <button
              type="button"
              onClick={resetAndStart}
              className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 text-xs font-bold"
            >
              Start Game
            </button>
          )}
          {phase === 'PLAYING' && (
            <button
              type="button"
              onClick={togglePause}
              className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 text-xs font-semibold"
            >
              Pause
            </button>
          )}
          {phase === 'PAUSED' && (
            <button
              type="button"
              onClick={togglePause}
              className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 text-xs font-bold"
            >
              Resume
            </button>
          )}
          {phase === 'GAME_OVER' && (
            <button
              type="button"
              onClick={resetAndStart}
              className="xp-btn cursor-pointer rounded-[2px] px-3 py-1 text-xs font-bold"
            >
              Play Again
            </button>
          )}
        </div>
      </div>

      {/* Pixel Sky Playfield */}
      <div
        ref={playfieldRef}
        onPointerDown={handlePointerDrag}
        onPointerMove={handlePointerDrag}
        className="relative min-h-0 flex-1 touch-none overflow-hidden"
        style={{
          background:
            'linear-gradient(180deg, #1E6BE0 0%, #4EA2F7 65%, #7FC6FA 86%, #459D20 86%, #347F14 100%)',
        }}
      >
        {/* Subtle Pixel Clouds */}
        <div className="pointer-events-none absolute top-5 left-8 h-4 w-14 bg-white/80" />
        <div className="pointer-events-none absolute top-3 left-11 h-3 w-8 bg-white/80" />
        <div className="pointer-events-none absolute top-10 right-10 h-4 w-16 bg-white/75" />
        <div className="pointer-events-none absolute top-8 right-14 h-3 w-8 bg-white/75" />

        {/* Falling Pixel Stars */}
        {stars.map((star) => (
          <div
            key={star.id}
            style={{
              left: `${star.xPct}%`,
              top: `${star.yPct}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="pointer-events-none absolute"
          >
            <svg viewBox="0 0 16 16" className="h-7 w-7 drop-shadow-[0_2px_2px_rgba(0,0,0,0.3)]" aria-hidden="true">
              <rect x="7" y="1" width="2" height="14" fill="#FFE838" />
              <rect x="1" y="7" width="14" height="2" fill="#FFE838" />
              <rect x="5" y="3" width="6" height="10" fill="#FFD11A" />
              <rect x="3" y="5" width="10" height="6" fill="#FFD11A" />
              <rect x="6" y="6" width="4" height="4" fill="#FFF7A8" />
            </svg>
          </div>
        ))}

        {/* Player Pixel Catcher */}
        <div
          style={{
            left: `${playerX}%`,
            width: `${PLAYER_WIDTH_PCT}%`,
            bottom: '9%',
            transform: 'translateX(-50%)',
          }}
          className="pointer-events-none absolute flex flex-col items-center"
        >
          <div
            className="h-4 w-full rounded-[2px] border-2 border-[#0B3278] shadow-[0_3px_0_rgba(0,0,0,0.28)]"
            style={{
              background:
                'linear-gradient(180deg, #FFE44D 0%, #58C243 45%, #2D8A21 100%)',
            }}
          />
        </div>

        {/* Ready / Paused / Game Over Overlays */}
        {phase !== 'PLAYING' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#06225C]/45 p-4">
            <div className="w-full max-w-xs rounded-[4px] border-2 border-[#0831D9] bg-[#ECE9D8] p-4 text-center shadow-lg">
              {phase === 'READY' && (
                <>
                  <h3 className="font-pixel text-xl font-bold text-[#0D2E6B]">
                    Pixel Catch
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#222222]">
                    Catch falling stars for 30 seconds (+10 pts each). Move with
                    Left/Right Arrow, A/D, or drag on screen.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndStart}
                    className="xp-btn mt-4 cursor-pointer rounded-[3px] px-5 py-1.5 text-xs font-bold"
                  >
                    Start Game
                  </button>
                </>
              )}

              {phase === 'PAUSED' && (
                <>
                  <h3 className="font-pixel text-xl font-bold text-[#0D2E6B]">
                    Game Paused
                  </h3>
                  <p className="mt-1 text-xs text-[#4A4842] tabular-nums">
                    Score: {score} · Time Left: {timeLeft}s
                  </p>
                  <div className="mt-4 flex justify-center gap-2">
                    <button
                      type="button"
                      onClick={togglePause}
                      className="xp-btn cursor-pointer rounded-[3px] px-4 py-1.5 text-xs font-bold"
                    >
                      Resume
                    </button>
                    <button
                      type="button"
                      onClick={resetAndStart}
                      className="xp-btn cursor-pointer rounded-[3px] px-3 py-1.5 text-xs"
                    >
                      Restart
                    </button>
                  </div>
                </>
              )}

              {phase === 'GAME_OVER' && (
                <>
                  <h3 className="font-pixel text-xl font-bold text-[#0D2E6B]">
                    Game Over
                  </h3>
                  <p className="mt-2 text-sm font-bold text-[#1F6E14] tabular-nums">
                    Final Score: {score}
                  </p>
                  <p className="mt-0.5 text-xs text-[#595750] tabular-nums">
                    Best Score: {bestScore}
                  </p>
                  <button
                    type="button"
                    onClick={resetAndStart}
                    className="xp-btn mt-4 cursor-pointer rounded-[3px] px-5 py-1.5 text-xs font-bold"
                  >
                    Play Again
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Touch & Button Controls Strip (Accessible for Mobile & Mouse) */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[#ACA899] bg-[#ECE9D8] px-3 py-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onPointerDown={() => holdMoveStart('left')}
            onPointerUp={() => holdMoveEnd('left')}
            onPointerLeave={() => holdMoveEnd('left')}
            onPointerCancel={() => holdMoveEnd('left')}
            aria-label="Move Left"
            className="xp-btn flex h-10 min-w-[64px] cursor-pointer items-center justify-center rounded-[3px] px-4 text-xs font-bold"
          >
            ◀ Left
          </button>
          <button
            type="button"
            onPointerDown={() => holdMoveStart('right')}
            onPointerUp={() => holdMoveEnd('right')}
            onPointerLeave={() => holdMoveEnd('right')}
            onPointerCancel={() => holdMoveEnd('right')}
            aria-label="Move Right"
            className="xp-btn flex h-10 min-w-[64px] cursor-pointer items-center justify-center rounded-[3px] px-4 text-xs font-bold"
          >
            Right ▶
          </button>
        </div>

        <span className="hidden text-[11px] text-[#595750] sm:inline">
          Keys: ← → or A / D
        </span>
      </div>
    </div>
  );
};
