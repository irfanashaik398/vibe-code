/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#0ff] font-terminal overflow-hidden flex flex-col relative glitch-container">
      <div className="static-noise"></div>
      <div className="scanlines"></div>

      {/* Header */}
      <header className="relative z-10 w-full py-4 px-8 flex justify-between items-center border-b-4 border-[#f0f] bg-black">
        <div className="flex items-center gap-4 tear">
          <div className="w-8 h-8 bg-[#0ff] flex items-center justify-center mix-blend-difference">
            <div className="w-4 h-4 bg-[#f0f]"></div>
          </div>
          <h1 className="text-3xl font-pixel glitch-text tracking-widest text-white" data-text="NEON_ARCADE.EXE">
            NEON_ARCADE.EXE
          </h1>
        </div>
        <div className="text-lg font-terminal text-[#f0f] tracking-widest animate-pulse">SYS.STATUS: CORRUPTED // ONLINE</div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 p-8 tear">
        {/* Game Area */}
        <div className="flex-1 flex justify-center items-center w-full max-w-2xl">
          <SnakeGame />
        </div>

        {/* Music Player Area */}
        <div className="w-full lg:w-96 flex-shrink-0">
          <MusicPlayer />
        </div>
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 py-2 text-center text-sm font-terminal text-[#0ff] tracking-widest border-t-4 border-[#0ff] bg-black uppercase">
        <span className="glitch-text" data-text="> AWAITING_INPUT...">{">"} AWAITING_INPUT...</span>
      </footer>
    </div>
  );
}
