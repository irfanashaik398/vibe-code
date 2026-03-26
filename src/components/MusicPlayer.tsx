import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

const TRACKS = [
  { title: "Neon Dreams", artist: "AI Synth", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { title: "Cybernetic Pulse", artist: "AI Synth", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { title: "Digital Horizon", artist: "AI Synth", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Audio play error:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="bg-black border-4 border-[#f0f] rounded-none p-6 w-full max-w-md mx-auto shadow-[8px_8px_0px_rgba(0,255,255,0.5)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-[#0ff] animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-1 h-full bg-[#0ff] animate-pulse"></div>
      
      <audio
        ref={audioRef}
        src={TRACKS[currentTrack].url}
        onEnded={handleEnded}
        loop={false}
      />
      
      <div className="flex flex-col items-center gap-4">
        <div className="text-center w-full border-b-2 border-[#0ff] pb-4 mb-2">
          <h3 className="text-2xl font-pixel text-[#0ff] tracking-wider drop-shadow-[0_0_5px_rgba(0,255,255,0.8)] uppercase">
            {TRACKS[currentTrack].title}
          </h3>
          <p className="text-[#f0f] text-lg font-terminal tracking-widest uppercase mt-2">
            {">"} {TRACKS[currentTrack].artist}
          </p>
        </div>

        <div className="flex items-center gap-6 mt-2">
          <button 
            onClick={prevTrack}
            className="p-2 text-[#0ff] hover:text-black hover:bg-[#0ff] rounded-none transition-colors border-2 border-transparent hover:border-[#0ff]"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="p-4 bg-[#f0f] text-black rounded-none hover:bg-black hover:text-[#f0f] border-4 border-[#f0f] transition-colors transform hover:scale-105"
          >
            {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
          </button>
          
          <button 
            onClick={nextTrack}
            className="p-2 text-[#0ff] hover:text-black hover:bg-[#0ff] rounded-none transition-colors border-2 border-transparent hover:border-[#0ff]"
          >
            <SkipForward size={24} />
          </button>
        </div>

        <div className="w-full flex justify-between items-center mt-4 px-4 font-terminal text-lg">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#f0f] animate-pulse"></div>
            <span className="text-[#0ff] uppercase tracking-widest">STREAM.ACTV</span>
          </div>
          <button onClick={toggleMute} className="text-[#0ff] hover:text-[#f0f] transition-colors">
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}
