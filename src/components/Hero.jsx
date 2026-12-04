import React, { useRef, useState } from "react";
import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeMute,
} from "react-icons/fa";

const Hero = () => {
  const videoRef = useRef(null);

  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleMute = () => {
  if (!videoRef.current) return;

  const newMuted = !videoRef.current.muted;
  videoRef.current.muted = newMuted;
  setIsMuted(newMuted);

  if (!newMuted) {
    videoRef.current.play();
  }
};

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  const playWithSound = () => {
  if (videoRef.current) {
    videoRef.current.muted = false;
    videoRef.current.play();
    setIsMuted(false);
    setIsPlaying(true);
  }
};



  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-[#090d16] text-white pt-20 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-radial-gradient from-slate-900 via-[#090d16] to-[#05070c]"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center py-12">

                {/* Left Side */}
        <div className="flex flex-col text-left justify-center order-2 md:order-1">

          <span className="text-xs md:text-sm font-semibold tracking-[0.2em] text-slate-400 uppercase mb-3">
            Portfolio • 2026
          </span>

          <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-none mb-6 uppercase">
            Ganesh <br />
            <span className="text-white">Soni</span>
          </h1>

          <h2 className="text-sm md:text-base font-bold tracking-[0.15em] text-slate-400 uppercase mb-4">
            Full-Stack Developer
          </h2>

          <p className="text-xs md:text-sm font-medium tracking-wide text-slate-400 uppercase mb-8 flex flex-wrap gap-x-3 gap-y-1">
            <span>HTML</span> •
            <span>CSS</span> •
            <span>JAVASCRIPT</span> •
            <span>MERN</span> •
            <span>TAILWIND CSS</span> •
            <span>PYTHON</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">

            <a
              href="#projects"
              className="bg-sky-500 hover:bg-sky-600 px-8 py-3 rounded-lg font-bold transition"
            >
              View Projects
            </a>


<a
  href={`${import.meta.env.BASE_URL}Ganesh-Soni-CV.pdf`}
  target="_blank"
  rel="noopener noreferrer"
  className="border border-slate-700 hover:border-white px-8 py-3 rounded-lg font-bold transition"
>
  View Resume
</a>



          </div>

          <div className="hidden md:flex flex-col items-start mt-16">
            <span className="text-[10px] tracking-[0.3em] uppercase text-slate-500 mb-2">
              Scroll
            </span>

            <div className="w-[1px] h-10 bg-slate-700"></div>
          </div>

        </div>

                {/* Right Side : Video */}
        <div className="flex justify-center items-center order-1 md:order-2 w-full">
          <div className="relative w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full border-4 border-cyan-400 shadow-2xl shadow-cyan-500/30 bg-black flex items-center justify-center overflow-hidden">

  <video
  ref={videoRef}
  src="/avatar.mp4"
  autoPlay
  loop
  muted={isMuted}
  playsInline
  preload="auto"
  onClick={playWithSound}
  onPlay={() => setIsPlaying(true)}
  onPause={() => setIsPlaying(false)}
  className="w-full h-full object-cover cursor-pointer"
/>
            {/* Controls */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-20">

              {/* Play / Pause */}
              <button
                onClick={togglePlayPause}
                className="bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition"
              >
                {isPlaying ? (
                  <FaPause size={18} />
                ) : (
                  <FaPlay size={18} />
                )}
              </button>

              {/* Mute / Unmute */}
              <button
                onClick={toggleMute}
                className="bg-black/70 hover:bg-black/90 text-white p-3 rounded-full transition"
              >
                {isMuted ? (
                  <FaVolumeMute size={18} />
                ) : (
                  <FaVolumeUp size={18} />
                )}
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;