'use client'

import React from 'react'

export default function CubeLoader() {
  return (
    <div className='flex flex-col items-center justify-center w-full h-full gap-12 p-12 bg-transparent perspective-container'>

      {/* 3D Scene Wrapper */}
      <div className="relative w-48 h-48" style={{ perspective: '600px' }}>

        {/* THE SPINNING CUBE CONTAINER */}
        <div
          className="animate-cube-spin w-24 h-24 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ transformStyle: 'preserve-3d' }}
        >

          {/* Internal Core (The energy source) */}
          <div className="animate-pulse-fast absolute inset-0 m-auto w-6 h-6 rounded-full bg-primary/60 blur-md" />

          {/* Front */}
          <div className="side-wrapper front">
            <div className="face border border-primary/30 bg-primary/5 rounded-sm" />
          </div>

          {/* Back */}
          <div className="side-wrapper back">
            <div className="face border border-primary/30 bg-primary/5 rounded-sm" />
          </div>

          {/* Right */}
          <div className="side-wrapper right">
            <div className="face border border-primary/30 bg-primary/5 rounded-sm" />
          </div>

          {/* Left */}
          <div className="side-wrapper left">
            <div className="face border border-primary/30 bg-primary/5 rounded-sm" />
          </div>

          {/* Top */}
          <div className="side-wrapper top">
            <div className="face border border-primary/30 bg-primary/5 rounded-sm" />
          </div>

          {/* Bottom */}
          <div className="side-wrapper bottom">
            <div className="face border border-primary/30 bg-primary/5 rounded-sm" />
          </div>
        </div>

        {/* Floor Shadow */}
        <div className="animate-shadow-breathe absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-4 rounded-full bg-primary/20 blur-lg" />
      </div>

      {/* Loading Text */}
      <div className="text-center space-y-2">
        <h3 className='text-sm font-semibold tracking-[0.3em] text-foreground uppercase'>
          Loading
          <span className="animate-glitch-text absolute inset-0 text-primary/50 font-mono tracking-widest">Loading</span>
        </h3>
        <p className="text-xs text-muted-foreground tracking-wide">
          Preparing your experience, please wait…
        </p>
      </div>

      <style>{`
        @keyframes cubeSpin {
          0% { transform: rotateX(0deg) rotateY(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg); }
        }

        @keyframes breathe {
          0%, 100% { transform: translateZ(48px); opacity: 0.8; }
          50% { transform: translateZ(80px); opacity: 0.4; border-color: rgba(255,255,255,0.8); }
        }

        @keyframes pulse-fast {
          0%, 100% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 1; }
        }

        @keyframes shadow-breathe {
          0%, 100% { transform: scale(1); opacity: 0.4; }
          50% { transform: scale(1.5); opacity: 0.2; }
        }

        @keyframes glitch {
          0% { clip-path: inset(10% 0 80% 0); transform: translate(-2px, 1px); }
          20% { clip-path: inset(80% 0 5% 0); transform: translate(2px, -1px); }
          40% { clip-path: inset(40% 0 50% 0); transform: translate(-2px, 2px); }
          60% { clip-path: inset(10% 0 60% 0); transform: translate(2px, -2px); }
          80% { clip-path: inset(30% 0 20% 0); transform: translate(1px, 2px); }
          100% { clip-path: inset(10% 0 80% 0); transform: translate(-2px, 1px); }
        }

        .animate-cube-spin {
          animation: cubeSpin 8s linear infinite;
        }

        .animate-pulse-fast {
          animation: pulse-fast 2s ease-in-out infinite;
        }

        .animate-shadow-breathe {
          animation: shadow-breathe 3s ease-in-out infinite;
        }

        .animate-glitch-text {
          animation: glitch 2s infinite linear alternate-reverse;
        }

        .side-wrapper {
          position: absolute;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          transform-style: preserve-3d;
        }

        .face {
          width: 100%;
          height: 100%;
          position: absolute;
          animation: breathe 3s ease-in-out infinite;
          backdrop-filter: blur(2px);
        }

        .front  { transform: rotateY(0deg); }
        .back   { transform: rotateY(180deg); }
        .right  { transform: rotateY(90deg); }
        .left   { transform: rotateY(-90deg); }
        .top    { transform: rotateX(90deg); }
        .bottom { transform: rotateX(-90deg); }
      `}</style>
    </div>
  )
}
