import React, { useState } from 'react';

const BoxLiftExample: React.FC = () => {
  const [height, setHeight] = useState(0);
  const boxWeight = 50; // Newtons
  const workDone = Math.round(boxWeight * (height / 100)); // height is in %, converting to meters (0-1) for calculation

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
        <div className="absolute top-2 text-center">
            <p className="font-mono text-xl text-indigo-300">{workDone} J</p>
            <p className="text-xs text-slate-400">Verrichtete Hubarbeit</p>
        </div>
        <div className="w-full flex-grow flex items-end justify-center relative">
            {/* Box */}
            <div 
                className="w-16 h-16 bg-amber-700 border-2 border-amber-800/50 flex items-center justify-center text-white font-bold transition-all duration-100"
                style={{ bottom: `${height}%` }}
            >
                {boxWeight}N
            </div>
            {/* Floor */}
            <div className="absolute bottom-0 w-full h-1 bg-slate-600"></div>
        </div>
        <div className="w-full flex items-center gap-2 px-4 mt-2">
            <span className="text-xs">0m</span>
            <input
                type="range"
                min="0"
                max="80" // max height in percent
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
            />
             <span className="text-xs">0.8m</span>
        </div>
    </div>
  );
};

export default BoxLiftExample;
