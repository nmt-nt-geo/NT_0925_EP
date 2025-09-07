import React from 'react';

const PendulumDiagram: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative text-xs text-slate-300 overflow-hidden p-2">
      <svg viewBox="0 0 200 120" className="w-full h-full">
        {/* Pivot Point */}
        <circle cx="100" cy="10" r="3" fill="#a3a3a3" />

        {/* Swing Path */}
        <path d="M 20 50 A 90 90 0 0 1 180 50" stroke="#4a5568" strokeWidth="1" fill="none" strokeDasharray="4 2" />

        {/* Left Position */}
        <g>
          <line x1="100" y1="10" x2="40" y2="70" stroke="#a3a3a3" strokeWidth="1.5" />
          <circle cx="40" cy="70" r="8" fill="#f59e0b" />
        </g>
        
        {/* Center Position */}
        <g>
          <line x1="100" y1="10" x2="100" y2="100" stroke="#a3a3a3" strokeWidth="1.5" />
          <circle cx="100" cy="100" r="8" fill="#f59e0b" />
        </g>
      </svg>
      
      {/* Annotations */}
      <div className="absolute top-[30%] left-[5%] text-center max-w-[80px]">
        <p className="font-bold">Umkehrpunkt</p>
        <p className="text-indigo-400">Höhenenergie (PE) max</p>
        <p className="text-purple-400">Bewegungsenergie (KE) = 0</p>
      </div>
      
      <div className="absolute bottom-[5%] left-1/2 -translate-x-1/2 text-center w-full">
        <p className="font-bold">Tiefster Punkt</p>
        <p className="text-indigo-400">Höhenenergie (PE) = 0</p>
        <p className="text-purple-400">Bewegungsenergie (KE) max</p>
      </div>
    </div>
  );
};

export default PendulumDiagram;