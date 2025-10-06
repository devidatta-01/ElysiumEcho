import { useEffect, useRef } from 'react';

interface ParticlesProps {
  count?: number;
}

export default function Particles({ count = 30 }: ParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'particle absolute animate-float';
      
      const startX = Math.random() * window.innerWidth;
      const drift = (Math.random() - 0.5) * 200;
      const duration = 15 + Math.random() * 15;
      const delay = Math.random() * 10;
      
      particle.style.left = startX + 'px';
      particle.style.bottom = '0px';
      particle.style.setProperty('--duration', duration + 's');
      particle.style.setProperty('--drift', drift + 'px');
      particle.style.animationDelay = delay + 's';
      
      container.appendChild(particle);
      
      setTimeout(() => {
        if (particle.parentNode) {
          particle.remove();
        }
        createParticle();
      }, (duration + delay) * 1000);
    };

    for (let i = 0; i < count; i++) {
      setTimeout(() => createParticle(), i * 500);
    }

    return () => {
      // Cleanup particles on unmount
      const particles = container.querySelectorAll('.particle');
      particles.forEach(particle => particle.remove());
    };
  }, [count]);

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 pointer-events-none overflow-hidden"
      data-testid="particles-container"
    />
  );
}
