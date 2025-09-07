import React, { useState } from 'react';

type BulbType = 'incandescent' | 'led';

const BulbExample: React.FC = () => {
  const [bulbType, setBulbType] = useState<BulbType>('incandescent');

  const data = {
    incandescent: { power: 60, efficiency: 5, color: 'rgba(251, 191, 36, 0.4)' },
    led: { power: 8, efficiency: 40, color: 'rgba(129, 140, 248, 0.4)' },
  };

  const current = data[bulbType];

  const ToggleButton: React.FC<{ type: BulbType; label: string }> = ({ type, label }) => (
    <button
      onClick={() => setBulbType(type)}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
        bulbType === type ? 'bg-indigo-600 text-white' : 'bg-slate-700 hover:bg-slate-600'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="w-full h-full flex flex-col items-center justify-between">
      <div className="flex gap-2">
        <ToggleButton type="incandescent" label="Glühbirne" />
        <ToggleButton type="led" label="LED-Lampe" />
      </div>

      <div className="relative flex items-center justify-center w-20 h-20">
         <div 
            className="absolute w-full h-full rounded-full transition-all"
            style={{ 
                backgroundColor: current.color,
                boxShadow: `0 0 40px 15px ${current.color}`
            }}
         />
        <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 z-10" fill="currentColor" viewBox="0 0 16 16">
            <path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a1.964 1.964 0 0 0-.453-.618A5.984 5.984 0 0 1 2 6zm6-5a5 5 0 0 0-3.479 8.592c.263.254.514.564.676.941L5.83 12h4.342l.632-1.467c.162-.377.413-.687.676-.941A5 5 0 0 0 8 1z"/>
        </svg>
      </div>

      <div className="text-center font-mono">
        <p className="text-lg text-indigo-300">{current.power} W</p>
        <p className="text-xs text-slate-400">Leistung</p>
      </div>

      <div className="w-full text-center">
        <p className="text-xs mb-1 text-slate-400">Wirkungsgrad (Licht)</p>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div className="bg-indigo-500 h-2.5 rounded-full transition-all" style={{ width: `${current.efficiency}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default BulbExample;
