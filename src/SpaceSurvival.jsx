
import { useEffect, useRef, useState } from "react";

const GAME_WIDTH = 340;
const GAME_HEIGHT = 440;
const SHIP_WIDTH = 38;
const SHIP_HEIGHT = 38;

export default function SpaceSurvival() {
  const [shipX, setShipX] = useState(151);
  const [asteroids, setAsteroids] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const gameRef = useRef(null);
  const shipRef = useRef(151);
  const keysRef = useRef({});
  const asteroidId = useRef(0);

  const startGame = () => {
    shipRef.current = 151;
    setShipX(151);
    setAsteroids([]);
    setScore(0);
    setGameOver(false);
    setPlaying(true);
    asteroidId.current = 0;
  };

  useEffect(() => {
    if (!playing) return;

    const handleKeyDown = (e) => {
      if (["ArrowLeft", "ArrowRight", "a", "d"].includes(e.key)) {
        e.preventDefault();
        keysRef.current[e.key] = true;
      }
    };

    const handleKeyUp = (e) => {
      keysRef.current[e.key] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    let animationFrame;
    let lastTime = 0;
    let spawnTimer = 0;

    const loop = (time) => {
      if (!lastTime) lastTime = time;
      const delta = Math.min(time - lastTime, 40);
      lastTime = time;

      const moveLeft =
        keysRef.current.ArrowLeft || keysRef.current.a;
      const moveRight =
        keysRef.current.ArrowRight || keysRef.current.d;

      if (moveLeft) {
        shipRef.current = Math.max(0, shipRef.current - delta * 0.3);
      }
      if (moveRight) {
        shipRef.current = Math.min(
          GAME_WIDTH - SHIP_WIDTH,
          shipRef.current + delta * 0.3
        );
      }

      setShipX(shipRef.current);

      spawnTimer += delta;
      if (spawnTimer > 850) {
        spawnTimer = 0;
        setAsteroids((prev) => [
          ...prev,
          {
            id: asteroidId.current++,
            x: Math.random() * (GAME_WIDTH - 34),
            y: -40,
            speed: 2 + Math.random() * 2,
          },
        ]);
      }

      setAsteroids((prev) => {
        const next = prev
          .map((asteroid) => ({
            ...asteroid,
            y: asteroid.y + asteroid.speed * (delta / 16),
          }))
          .filter((asteroid) => asteroid.y < GAME_HEIGHT + 40);

        const collision = next.some(
          (asteroid) =>
            asteroid.x < shipRef.current + SHIP_WIDTH - 5 &&
            asteroid.x + 34 > shipRef.current + 5 &&
            asteroid.y < GAME_HEIGHT - 48 + SHIP_HEIGHT - 5 &&
            asteroid.y + 34 > GAME_HEIGHT - 48 + 5
        );

        if (collision) {
          setPlaying(false);
          setGameOver(true);
          setBestScore((best) => Math.max(best, score));
        }

        return next;
      });

      setScore((value) => value + 0.01);
      animationFrame = requestAnimationFrame(loop);
    };

    animationFrame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [playing, score]);

  const moveShip = (direction) => {
    const amount = direction === "left" ? -22 : 22;
    shipRef.current = Math.max(
      0,
      Math.min(GAME_WIDTH - SHIP_WIDTH, shipRef.current + amount)
    );
    setShipX(shipRef.current);
  };

  return (
    <section className="space-game-section" id="space-survival">
      <div className="space-game-heading">
        <span className="space-game-tag">INTERACTIVE EXPERIENCE</span>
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

        <div className="space-game-screen" ref={gameRef}>
          <div className="game-stars">✦　 ·　✧　 ·　✦　 ·　✧　 ·　✦</div>

          {asteroids.map((asteroid) => (
            <div
              key={asteroid.id}
              className="game-asteroid"
              style={{
                left: asteroid.x,
                top: asteroid.y,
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
            onPointerDown={() => moveShip("left")}
            aria-label="Move left"
          >
            ←
          </button>
          <span>USE ARROW KEYS OR TOUCH CONTROLS</span>
          <button
            onPointerDown={() => moveShip("right")}
            aria-label="Move right"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
