
import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  delay: number;
  duration: number;
}

const CoinAnimation: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const newParticles: Particle[] = [];
    const count = 20;

    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: i,
        // Start from center of screen roughly
        x: 50 + (Math.random() * 20 - 10), 
        y: 60 + (Math.random() * 20 - 10),
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 1,
        delay: Math.random() * 0.2,
        duration: 0.8 + Math.random() * 0.5
      });
    }
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[10002] overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] animate-diamond-fly"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            transform: `scale(${p.scale}) rotate(${p.rotation}deg)`,
            '--delay': `${p.delay}s`,
            '--duration': `${p.duration}s`,
          } as React.CSSProperties}
        >
          <i className="fa-solid fa-gem"></i>
        </div>
      ))}
      <style>{`
        @keyframes diamond-fly {
          0% {
            opacity: 0;
            transform: translate(0, 0) scale(0) rotate(0deg);
          }
          10% {
            opacity: 1;
            transform: translate(
              ${(Math.random() - 0.5) * 100}px, 
              ${(Math.random() - 0.5) * 100}px
            ) scale(1.2) rotate(45deg);
          }
          100% {
            opacity: 0;
            left: 85%; /* Target the top right navbar area */
            top: 5%;
            transform: translate(0, 0) scale(0.3) rotate(720deg);
          }
        }
        .animate-diamond-fly {
          animation: diamond-fly var(--duration) cubic-bezier(0.17, 0.67, 0.83, 0.67) forwards;
          animation-delay: var(--delay);
        }
      `}</style>
    </div>
  );
};

export default CoinAnimation;
