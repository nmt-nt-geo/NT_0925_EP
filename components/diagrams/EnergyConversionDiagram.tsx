import React from 'react';

const EnergyConversionDiagram: React.FC = () => {
  const usefulEnergy = 5; // % for incandescent bulb
  const wastedEnergy = 95; // %

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-xs text-slate-300">
      <p className="font-bold text-sm mb-4">Energieumwandlung einer Glühbirne</p>
      <div className="w-full flex items-center justify-between">
        
        {/* Input */}
        <div className="text-center p-2 bg-slate-800 rounded-md border border-slate-700 w-1/4">
          <p className="font-bold text-indigo-400">100%</p>
          <p>Elektrische Energie</p>
        </div>

        {/* Arrow */}
        <svg className="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>

        {/* Conversion Box */}
         <div className="text-center p-2 bg-slate-800 rounded-md border border-slate-700">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 mx-auto mb-1 text-amber-400" fill="currentColor" viewBox="0 0 16 16">
            <path d="M2 6a6 6 0 1 1 10.174 4.31c-.203.196-.359.4-.453.619l-.762 1.769A.5.5 0 0 1 10.5 13a.5.5 0 0 1 0 1 .5.5 0 0 1 0 1l-.224.447a1 1 0 0 1-.894.553H6.618a1 1 0 0 1-.894-.553L5.5 15a.5.5 0 0 1 0-1 .5.5 0 0 1 0-1 .5.5 0 0 1-.46-.302l-.761-1.77a1.964 1.964 0 0 0-.453-.618A5.984 5.984 0 0 1 2 6z"/>
          </svg>
          <p>Glühbirne</p>
        </div>

        {/* Arrow */}
        <svg className="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
        
        {/* Outputs */}
        <div className="w-1/4 space-y-2">
           <div className="text-center p-2 bg-green-900/40 rounded-md border border-green-500/50">
            <p className="font-bold text-green-400">{usefulEnergy}%</p>
            <p>Nutzenergie (Licht)</p>
          </div>
           <div className="text-center p-2 bg-red-900/40 rounded-md border border-red-500/50">
            <p className="font-bold text-red-400">{wastedEnergy}%</p>
            <p>Verlust (Wärme)</p>
          </div>
        </div>
      </div>
       <p className="mt-4 font-mono bg-slate-800 px-3 py-1 rounded-md">Wirkungsgrad η = {usefulEnergy}%</p>
    </div>
  );
};

export default EnergyConversionDiagram;