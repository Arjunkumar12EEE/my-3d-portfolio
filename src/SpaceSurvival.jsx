
import { useEffect, useRef, useState } from "react";

const GAME_WIDTH = 340;
const GAME_HEIGHT = 440;
const SHIP_WIDTH = 38;
const SHIP_HEIGHT = 38;
const ASTEROID_SIZE = 34;

export default function SpaceSurvival() {
  const [shipX, setShipX] = useState(151);
  const [asteroids, setAsteroids] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const shipRef = useRef(151);
  const keysRef = useRef({});
  const asteroidsRef = useRef([]);
  const scoreRef = useRef(0);
  const asteroidId = useRef(0);

  const startGame = () => {
    shipRef.current = 151;
    keysRef.current = {};
    asteroidsRef.current = [];
    scoreRef.current = 0;
    asteroidId.current = 0;

    setShipX(151);
    setAsteroids([]);
    setScore(0);
    setGameOver(false);
    setPlaying(true);
  };

  useEffect(() => {
    if (!playing) return;

    let animationFrame;
    let lastTime = 0;
    let spawnTimer = 0;
    let scoreTimer = 0;
    let active = true;

    const handleKeyDown = (e) => {
      const key = e.key.toLowerCase();

      if (["arrowleft", "arrowright", "a", "d"].includes(key)) {
        e.preventDefault();
        keysRef.current[key] = true;
      }
    };

    const handleKeyUp = (e) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    const handleBlur = () => {
      keysRef.current = {};
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    const loop = (time) => {
      if (!active) return;

      if (!lastTime) lastTime = time;

      const delta = Math.min(time - lastTime, 40);
      lastTime = time;

      // SHIP MOVEMENT
      const moveLeft =
        keysRef.current.arrowleft || keysRef.current.a;

      const moveRight =
        keysRef.current.arrowright || keysRef.current.d;

      if (moveLeft) {
        shipRef.current = Math.max(
          0,
          shipRef.current - delta * 0.32
        );
      }

      if (moveRight) {
        shipRef.current = Math.min(
          GAME_WIDTH - SHIP_WIDTH,
          shipRef.current + delta * 0.32
        );
      }

      setShipX(shipRef.current);

      // ASTEROID SPAWNING
      spawnTimer += delta;

      if (spawnTimer >= 750) {
        spawnTimer = 0;

        asteroidsRef.current = [
          ...asteroidsRef.current,
          {
            id: asteroidId.current++,
            x: Math.random() * (GAME_WIDTH - ASTEROID_SIZE),
            y: -ASTEROID_SIZE,
            speed: 2.5 + Math.random() * 2,
            rotation: Math.random() * 360,
          },
        ];
      }

      // ASTEROID MOVEMENT
      const nextAsteroids = asteroidsRef.current
        .map((asteroid) => ({
          ...asteroid,
          y: asteroid.y + asteroid.speed * (delta / 16),
          rotation: asteroid.rotation + delta * 0.08,
        }))
        .filter(
          (asteroid) => asteroid.y < GAME_HEIGHT + ASTEROID_SIZE
        );

      // COLLISION DETECTION
      const shipY = GAME_HEIGHT - 48;

      const collision = nextAsteroids.some((asteroid) => {
        return (
          asteroid.x + 7 < shipRef.current + SHIP_WIDTH - 5 &&
          asteroid.x + ASTEROID_SIZE - 7 > shipRef.current + 5 &&
          asteroid.y + 7 < shipY + SHIP_HEIGHT - 5 &&
          asteroid.y + ASTEROID_SIZE - 7 > shipY + 5
        );
      });

      asteroidsRef.current = nextAsteroids;
      setAsteroids(nextAsteroids);

      // SCORE
      scoreTimer += delta;

      if (scoreTimer >= 100) {
        const points = scoreTimer / 1000;
        scoreTimer = 0;

        scoreRef.current += points;
        setScore(scoreRef.current);
      }

      // GAME OVER
      if (collision) {
        active = false;
        keysRef.current = {};

        setPlaying(false);
        setGameOver(true);

        setBestScore((best) =>
          Math.max(best, Math.floor(scoreRef.current))
        );

        return;
      }

      animationFrame = requestAnimationFrame(loop);
    };

    animationFrame = requestAnimationFrame(loop);

    return () => {
      active = false;
      cancelAnimationFrame(animationFrame);

      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
    };
  }, [playing]);

  // TOUCH CONTROLS
  const holdDirection = (direction) => {
    keysRef.current[direction] = true;
  };

  const releaseDirection = (direction) => {
    keysRef.current[direction] = false;
  };

  return (
    <section className="space-game-section" id="space-survival">
      <div className="space-game-heading">
        <span className="space-game-tag">
          INTERACTIVE EXPERIENCE
        </span>

        <h2>
          SPACE <span>SURVIVAL</span>
        </h2>

        <p>
          Pilot your spaceship. Dodge the asteroids. Survive as long as you can.
        </p>
      </div>

      <div className="space-game-panel">
        <div className="space-game-stats">
          <div>
            <small>SCORE</small>
            <strong>{Math.floor(score)}</strong>
          </div>

          <div>
            <small>BEST</small>
            <strong>{bestScore}</strong>
          </div>
        </div>

        <div className="space-game-screen">
          <div className="game-stars">
            ✦　 ·　✧　 ·　✦　 ·　✧　 ·　✦
          </div>

          {asteroids.map((asteroid) => (
            <div
              key={asteroid.id}
              className="game-asteroid"
              style={{
                left: asteroid.x,
                top: asteroid.y,
                transform: `rotate(${asteroid.rotation}deg)`,
              }}
            >
              ☄
            </div>
          ))}

          <div
            className="game-spaceship"
            style={{ left: shipX }}
          >
            🚀
          </div>

          {!playing && (
            <div className="game-overlay">
              <div className="game-overlay-content">
                <span className="game-overlay-icon">
                  {gameOver ? "💥" : "🚀"}
                </span>

                <h3>
                  {gameOver ? "MISSION FAILED" : "READY TO PLAY?"}
                </h3>

                <p>
                  {gameOver
                    ? `Your score: ${Math.floor(score)}`
                    : "Avoid the falling asteroids and survive!"}
                </p>

                <button onClick={startGame}>
                  {gameOver ? "PLAY AGAIN" : "START GAME"}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="space-game-controls">
          <button
            onPointerDown={() => holdDirection("arrowleft")}
            onPointerUp={() => releaseDirection("arrowleft")}
            onPointerLeave={() => releaseDirection("arrowleft")}
            onPointerCancel={() => releaseDirection("arrowleft")}
            aria-label="Move left"
          >
            ←
          </button>

          <span>USE ARROW KEYS OR TOUCH CONTROLS</span>

          <button
            onPointerDown={() => holdDirection("arrowright")}
            onPointerUp={() => releaseDirection("arrowright")}
            onPointerLeave={() => releaseDirection("arrowright")}
            onPointerCancel={() => releaseDirection("arrowright")}
            aria-label="Move right"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
