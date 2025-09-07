import React, { useState } from 'react';

const DamExample: React.FC = () => {
  const [mode, setMode] = useState<'idle' | 'pumping' | 'generating'>('idle');
  
  const getWaterLevel = (m: typeof mode) => {
    if (m === 'pumping') return 0;
    if (m === 'generating') return 100;
    return 50;
  };

  const waterLevel = getWaterLevel(mode);

  const getTransitionMessage = () => {
    if (mode === 'pumping') return 'Elektrische Energie ➔ Höhenenergie';
    if (mode === 'generating') return 'Höhenenergie ➔ Elektrische Energie';
    return 'Wähle eine Aktion';
  };
  
  return (
    <div className="w-full h-full flex flex-col items-center justify-between text-xs">
      <div className="flex gap-2">
        <button onClick={() => setMode('pumping')} className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-md">Pumpen</button>
        <button onClick={() => setMode('generating')} className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-md">Generieren</button>
      </div>
      
      <div className="w-full flex justify-around items-end h-24">
        {/* Upper Reservoir */}
        <div className="w-2/5 h-full border-2 border-slate-600 bg-slate-800 relative">
          <div className="absolute bottom-0 w-full bg-blue-500 transition-all duration-1000" style={{ height: `${waterLevel}%` }}></div>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-slate-400">Oben</div>
        </div>
        
        <div className="h-full flex flex-col items-center justify-center text-indigo-400 font-semibold text-center w-24">
          <p>{getTransitionMessage()}</p>
        </div>

        {/* Lower Reservoir */}
        <div className="w-2/5 h-full border-2 border-slate-600 bg-slate-800 relative">
          <div className="absolute bottom-0 w-full bg-blue-500 transition-all duration-1000" style={{ height: `${100 - waterLevel}%` }}></div>
           <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-slate-400">Unten</div>
        </div>
      </div>
       <button onClick={() => setMode('idle')} className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-md text-xs">Reset</button>
    </div>
  );
};

export default DamExample;
