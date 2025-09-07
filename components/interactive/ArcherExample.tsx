import React, { useState, useRef, useCallback } from 'react';
import TargetIcon from '../icons/TargetIcon';

const ArcherExample: React.FC = () => {
  const [drawDistance, setDrawDistance] = useState(0);
  const [isDrawing, setIsDrawing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const maxDraw = 100;
  const startX = 50;

  const handleInteractionStart = (clientX: number) => {
    if (containerRef.current) {
      setIsDrawing(true);
      updateDraw(clientX);
    }
  };
  
  const handleInteractionMove = (clientX: number) => {
    if (isDrawing && containerRef.current) {
      updateDraw(clientX);
    }
  };

  const updateDraw = (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const relativeX = clientX - rect.left;
      const newDraw = Math.max(0, Math.min(maxDraw, startX - relativeX));
      setDrawDistance(newDraw);
  };
  
  const handleInteractionEnd = useCallback(() => {
    setIsDrawing(false);
    setDrawDistance(0);
  }, []);

  const storedEnergy = Math.round(0.02 * drawDistance * drawDistance);

  return (
    <div
      ref={containerRef}
      className="w-full h-full flex flex-col items-center justify-center select-none touch-none"
      onMouseDown={(e) => handleInteractionStart(e.clientX)}
      onMouseMove={(e) => handleInteractionMove(e.clientX)}
      onMouseUp={handleInteractionEnd}
      onMouseLeave={handleInteractionEnd}
      onTouchStart={(e) => handleInteractionStart(e.touches[0].clientX)}
      onTouchMove={(e) => handleInteractionMove(e.touches[0].clientX)}
      onTouchEnd={handleInteractionEnd}
    >
      <div className="absolute top-2 text-center">
        <p className="font-mono text-xl text-indigo-300">{storedEnergy} J</p>
        <p className="text-xs text-slate-400">Gespeicherte Spannenergie</p>
      </div>
      
      <div className="w-full h-24 relative flex items-center">
        <svg viewBox="0 0 200 100" className="w-full h-full">
          {/* Bow */}
          <path d="M 50 10 C 150 50, 150 50, 50 90" stroke="#a3a3a3" strokeWidth="3" fill="none" />
          
          {/* Bowstring */}
          <line x1={50} y1={10} x2={50 - drawDistance} y2={50} stroke="#e2e8f0" strokeWidth="2" />
          <line x1={50 - drawDistance} y2={50} x2={50} y1={90} stroke="#e2e8f0" strokeWidth="2" />
          
          {/* Arrow */}
          <g transform={`translate(-${drawDistance}, 0)`}>
            <line x1={50} y1={50} x2={100} y2={50} stroke="#f59e0b" strokeWidth="2" />
            <polygon points="98,45 110,50 98,55" fill="#f59e0b" />
          </g>
        </svg>

        <div className="absolute right-0 top-1/2 -translate-y-1/2">
            <TargetIcon className="w-16 h-16 text-slate-500" />
        </div>
      </div>
       <p className="mt-2 text-xs text-center text-slate-500">Klicken & Ziehen, um den Bogen zu spannen</p>
    </div>
  );
};

export default ArcherExample;
