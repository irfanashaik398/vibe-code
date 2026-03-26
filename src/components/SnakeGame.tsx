import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 120;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  
  const directionRef = useRef(direction);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && hasStarted && !gameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (gameOver || isPaused || !hasStarted) return;

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
          if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
          if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
          if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, isPaused, hasStarted]);

  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDir = directionRef.current;
        const newHead = {
          x: head.x + currentDir.x,
          y: head.y + currentDir.y,
        };

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        setDirection(currentDir);
        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, SPEED);
    return () => clearInterval(intervalId);
  }, [food, gameOver, isPaused, hasStarted, generateFood]);

  return (
    <div className="flex flex-col items-center">
      <div className="flex justify-between w-full max-w-[400px] mb-4 px-2">
        <div className="text-[#0ff] font-pixel text-xl tracking-widest drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]">
          SCORE: {score.toString().padStart(4, '0')}
        </div>
        <div className="text-[#f0f] font-pixel text-xl tracking-widest drop-shadow-[0_0_8px_rgba(255,0,255,0.8)]">
          SNAKE.EXE
        </div>
      </div>

      <div 
        className="relative bg-black border-4 border-[#0ff] rounded-none overflow-hidden shadow-[0_0_30px_rgba(0,255,255,0.3)]"
        style={{
          width: 400,
          height: 400,
          backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}
      >
        {!hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-10">
            <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-pixel glitch-text mb-8 tracking-widest"
              data-text="NEON_SNAKE"
            >
              NEON_SNAKE
            </motion.h2>
            <motion.button 
              onClick={resetGame}
              className="px-8 py-3 bg-transparent border-4 border-[#f0f] text-[#f0f] font-pixel tracking-widest rounded-none hover:bg-[#f0f] hover:text-black transition-colors"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              START_GAME
            </motion.button>
            <p className="text-[#0ff] mt-6 text-lg font-terminal">Use Arrow Keys or WASD to move</p>
            <p className="text-[#f0f] mt-2 text-sm font-terminal">Press SPACE to pause</p>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-10 tear">
            <motion.h2 
              initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="text-4xl font-pixel glitch-text mb-4 tracking-widest"
              data-text="SYS_FAILURE"
            >
              SYS_FAILURE
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-[#0ff] font-terminal text-2xl mb-8"
            >
              FINAL_SCORE: {score}
            </motion.p>
            <motion.button 
              onClick={resetGame}
              className="px-8 py-3 bg-transparent border-4 border-[#0ff] text-[#0ff] font-pixel tracking-widest rounded-none hover:bg-[#0ff] hover:text-black transition-colors"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              REBOOT.EXE
            </motion.button>
          </div>
        )}

        {isPaused && hasStarted && !gameOver && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-10">
            <h2 className="text-4xl font-pixel text-[#f0f] tracking-widest animate-pulse drop-shadow-[0_0_10px_rgba(255,0,255,0.8)]">PAUSED</h2>
          </div>
        )}

        {/* Food */}
        <div 
          className="absolute bg-[#f0f] rounded-none shadow-[0_0_15px_rgba(255,0,255,1)]"
          style={{
            width: 20,
            height: 20,
            left: food.x * 20,
            top: food.y * 20,
            transform: 'scale(0.8)'
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute rounded-none ${isHead ? 'bg-[#f0f] z-10' : 'bg-[#0ff] opacity-90'}`}
              style={{
                width: 20,
                height: 20,
                left: segment.x * 20,
                top: segment.y * 20,
                boxShadow: isHead ? '0 0 15px rgba(255,0,255,0.8)' : '0 0 8px rgba(0,255,255,0.5)',
                transform: 'scale(0.9)'
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
