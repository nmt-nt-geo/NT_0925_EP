import React, { useState, useRef, useEffect, useCallback } from 'react';

const PendulumExample: React.FC = () => {
  const [angle, setAngle] = useState(0.8); // radians
  const [isDragging, setIsDragging] = useState(false);
  const velocity = useRef(0);
  // FIX: Initialize useRef with null and update type to handle initial null value.
  const animationFrame = useRef<number | null>(null);

  const length = 80; // pixels
  const gravity = 0.005; 
  const damping = 0.995;

  const animate = useCallback(() => {
    if (!isDragging) {
      const acceleration = (-gravity / length) * Math.sin(angle);
      velocity.current += acceleration;
      velocity.current *= damping;
      setAngle(prevAngle => prevAngle + velocity.current);
    }
    if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
    }
    animationFrame.current = requestAnimationFrame(animate);
  }, [angle, isDragging]);

  useEffect(() => {
    animationFrame.current = requestAnimationFrame(animate);
    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [animate]);

  const handleInteractionStart = () => {
    setIsDragging(true);
    velocity.current = 0;
  };
  
  const handleInteractionMove = (clientX: number, clientY: number, rect: DOMRect) => {
    if (isDragging) {
      const x = clientX - (rect.left + rect.width / 2);
      const y = clientY - rect.top;
      setAngle(Math.atan2(x, y));
    }
  };
  
  const handleInteractionEnd = () => {
    setIsDragging(false);
  };
  
  const containerRef = useRef<HTMLDivElement>(null);

  const onMouseDown = (e: React.MouseEvent) => {
      handleInteractionStart();
  };
  const onMouseMove = (e: React.MouseEvent) => {
      if (isDragging && containerRef.current) {
          handleInteractionMove(e.clientX, e.clientY, containerRef.current.getBoundingClientRect());
      }
  };
  const onTouchStart = (e: React.TouchEvent) => {
      handleInteractionStart();
  };
  const onTouchMove = (e: React.TouchEvent) => {
      if(isDragging && containerRef.current){
          handleInteractionMove(e.touches[0].clientX, e.touches[0].clientY, containerRef.current.getBoundingClientRect());
      }
  };
  
  const maxHeight = length * (1 - Math.cos(Math.PI / 2.5));
  const currentHeight = length * (1 - Math.cos(angle));

  const potentialEnergy = Math.min(100, (currentHeight / maxHeight) * 100);
  const kineticEnergy = Math.min(100, (Math.abs(velocity.current) / 0.1) * 100);

  return (
    <div ref={containerRef} className="w-full h-full flex items-center justify-center cursor-pointer touch-none"
      onMouseUp={handleInteractionEnd} onMouseLeave={handleInteractionEnd} onTouchEnd={handleInteractionEnd}
    >
      {/* Energy Bars */}
      <div className="absolute left-4 bottom-4 w-16 h-24 flex gap-2 items-end">
        <div className="w-1/2 bg-slate-700 h-full rounded-t-md relative">
          <div className="absolute bottom-0 w-full bg-indigo-500 rounded-t-md transition-all" style={{height: `${potentialEnergy}%`}}></div>
        </div>
        <div className="w-1/2 bg-slate-700 h-full rounded-t-md relative">
          <div className="absolute bottom-0 w-full bg-purple-500 rounded-t-md transition-all" style={{height: `${kineticEnergy}%`}}></div>
        </div>
         <p className="absolute -bottom-4 text-xs text-slate-400 w-full text-center">PE / KE</p>
      </div>
      
      {/* Pendulum */}
      <div className="relative w-px h-full" onMouseMove={onMouseMove} onTouchMove={onTouchMove}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-500 rounded-full" />
        <div 
          className="absolute top-0 left-1/2 origin-top-left"
          style={{ transform: `rotate(${angle}rad)`, height: `${length}px` }}
        >
          <div className="w-px h-full bg-slate-500" />
          <div 
            className="absolute -bottom-3 -left-3 w-6 h-6 bg-amber-400 rounded-full"
            onMouseDown={onMouseDown} onTouchStart={onTouchStart}
          />
        </div>
      </div>
      
      <p className="absolute bottom-2 text-xs text-slate-500">Ziehe den Ball und lass ihn los</p>
    </div>
  );
};

export default PendulumExample;