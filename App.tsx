import React, { useState, useCallback } from 'react';
import { RotateCcw, Trash2 } from 'lucide-react';
import Square from './components/Square';
import ScoreBoard from './components/ScoreBoard';
import { Player, WinnerInfo, Scores } from './types';

const INITIAL_BOARD: Player[] = Array(9).fill(null);

const App: React.FC = () => {
  const [board, setBoard] = useState<Player[]>(INITIAL_BOARD);
  const [xIsNext, setXIsNext] = useState<boolean>(true);
  const [scores, setScores] = useState<Scores>({ X: 0, O: 0 });
  const [winnerInfo, setWinnerInfo] = useState<WinnerInfo>({ 
    winner: null, 
    line: null, 
    isDraw: false 
  });

  const calculateWinner = useCallback((squares: Player[]): WinnerInfo => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8],
      [0, 3, 6], [1, 4, 7], [2, 5, 8],
      [0, 4, 8], [2, 4, 6]
    ];

    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: [a, b, c], isDraw: false };
      }
    }

    if (!squares.includes(null)) {
      return { winner: null, line: null, isDraw: true };
    }

    return { winner: null, line: null, isDraw: false };
  }, []);

  const handleClick = (i: number) => {
    if (board[i] || winnerInfo.winner || winnerInfo.isDraw) return;

    const newBoard = [...board];
    newBoard[i] = xIsNext ? 'X' : 'O';
    setBoard(newBoard);
    
    const result = calculateWinner(newBoard);
    if (result.winner) {
      setWinnerInfo(result);
      const winnerKey = result.winner as keyof Scores;
      setScores(prev => ({ 
        ...prev, 
        [winnerKey]: prev[winnerKey] + 1 
      }));
    } else if (result.isDraw) {
      setWinnerInfo(result);
    } else {
      setXIsNext(!xIsNext);
    }
  };

  const resetGame = () => {
    setBoard(INITIAL_BOARD);
    setXIsNext(true);
    setWinnerInfo({ winner: null, line: null, isDraw: false });
  };

  const resetScores = () => {
    setScores({ X: 0, O: 0 });
    resetGame();
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-[#050507]">
      {/* Background Decorative Blurs */}
      <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-cyan-600/10 rounded-full blur-[130px] bg-glow z-0"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-rose-600/10 rounded-full blur-[130px] bg-glow z-0" style={{ animationDelay: '-5s' }}></div>

      <header className="mb-8 text-center relative z-10 select-none">
        <h1 className="text-4xl sm:text-6xl font-orbitron font-bold mb-3 tracking-tighter">
          NEON <span className="text-cyan-400 neon-text-cyan">TIC</span> <span className="text-rose-400 neon-text-rose">TAC</span> TOE
        </h1>
        <div className="h-[1px] w-32 mx-auto bg-gradient-to-r from-transparent via-zinc-700 to-transparent mb-3"></div>
        <p className="text-zinc-500 text-[9px] tracking-[0.7em] uppercase font-bold text-center">Battle for Supremacy</p>
      </header>

      <main className="flex flex-col items-center gap-6 w-full max-w-md relative z-10">
        <ScoreBoard scores={scores} xIsNext={xIsNext} winner={winnerInfo.winner} />

        <div className="grid grid-cols-3 gap-3 sm:gap-4 p-4 rounded-[2rem] glass shadow-2xl relative">
          {winnerInfo.isDraw && (
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-[2rem] flex flex-col items-center justify-center z-20">
              <span className="text-2xl font-orbitron font-bold text-zinc-300 animate-pulse tracking-widest uppercase">Draw</span>
              <button onClick={resetGame} className="mt-4 text-xs text-cyan-400 hover:underline uppercase tracking-widest font-bold">Try Again</button>
            </div>
          )}

          {board.map((square, i) => (
            <Square
              key={i}
              value={square}
              onClick={() => handleClick(i)}
              isWinningSquare={winnerInfo.line?.includes(i) || false}
              disabled={!!winnerInfo.winner || winnerInfo.isDraw}
            />
          ))}
        </div>

        <div className="flex gap-3 w-full mt-4">
          <button
            onClick={resetGame}
            className="flex-1 py-4 rounded-xl glass text-zinc-300 font-bold tracking-widest uppercase text-[10px]
                       hover:bg-white/[0.05] hover:text-white transition-all duration-300 flex items-center justify-center gap-3 active:scale-95"
          >
            <RotateCcw size={16} className="text-cyan-400" />
            Next Round
          </button>
          <button
            onClick={resetScores}
            className="px-5 rounded-xl glass text-zinc-600 hover:text-rose-500 hover:border-rose-900/30 
                       transition-all duration-300 flex items-center justify-center active:scale-95"
            title="Reset All Scores"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </main>

      <footer className="mt-12 text-zinc-800 text-[8px] tracking-[1em] uppercase font-semibold pointer-events-none select-none opacity-40">
        Production Build v1.3.1
      </footer>
    </div>
  );
};

export default App;