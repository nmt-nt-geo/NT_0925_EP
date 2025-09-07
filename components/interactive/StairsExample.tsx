import React, { useState } from 'react';

const StairsExample: React.FC = () => {
  const [time, setTime] = useState(10); // seconds
  const workDone = 1500; // Joules (fixed work for climbing the stairs)
  const power = (workDone / time).toFixed(0);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="absolute top-2 text-center">
        <p className="font-mono text-xl text-indigo-300">{power} W</p>
        <p className="text-xs text-slate-400">Benötigte Leistung</p>
      </div>

      <div className="w-48 h-24 relative overflow-hidden">
        {/* Stairs */}
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute bg-slate-700" style={{ left: `${i*20}%`, bottom: 0, width: `${100-i*20}%`, height: `${(i+1)*20}%`}}></div>
        ))}
        {/* Person */}
        <div 
            className="w-4 h-8 bg-indigo-400 rounded-t-md absolute bottom-0 transition-all"
            style={{ 
                left: 'calc(80% - 0.5rem)', 
                bottom: '100%', 
                transitionDuration: `${time*1000}ms`,
                animation: `climb ${time}s linear infinite`,
            }}
        ></div>
        <style>{`
            @keyframes climb {
                0% { transform: translate(calc(-48px * 4), 0px); }
                20% { transform: translate(calc(-48px * 3), -24px); }
                40% { transform: translate(calc(-48px * 2), -48px); }
                60% { transform: translate(calc(-48px * 1), -72px); }
                80% { transform: translate(calc(-48px * 0), -96px); }
                100% { transform: translate(calc(-48px * 0), -96px); }
            }
        `}</style>
      </div>
       
      <div className="w-full flex items-center gap-2 px-4 mt-8">
        <span className="text-xs">schnell (2s)</span>
        <input
          type="range"
          min="2"
          max="20"
          value={time}
          onChange={(e) => setTime(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
        />
        <span className="text-xs">langsam (20s)</span>
      </div>
    </div>
  );
};

export default StairsExample;
