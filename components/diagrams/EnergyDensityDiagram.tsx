import React from 'react';

const EnergyDensityDiagram: React.FC = () => {
  const data = [
    { label: 'Kartoffeln', value: 3500, color: 'bg-yellow-500' },
    { label: 'Holz', value: 15000, color: 'bg-amber-700' },
    { label: 'Schokolade', value: 22000, color: 'bg-stone-600' },
    { label: 'Steinkohle', value: 29000, color: 'bg-slate-500' },
  ];
  
  const maxValue = 30000;
  const yAxisLabels = [0, 15000, 30000];

  return (
    <div className="w-full h-full flex flex-col p-4 text-xs text-slate-300">
      <p className="font-bold text-sm mb-2">Energiegehalt in kJ pro 1 kg</p>
      <div className="flex-grow w-full flex">
        {/* Y-Axis */}
        <div className="h-full flex flex-col justify-between text-right pr-2 shrink-0">
          {yAxisLabels.slice().reverse().map(label => (
            <span key={label} className="text-slate-400">{label.toLocaleString('de-DE')}</span>
          ))}
        </div>

        {/* Chart Area */}
        <div className="w-full h-full relative">
          {/* Grid Lines */}
          {yAxisLabels.map(label => (
            <div 
              key={`line-${label}`}
              className="absolute w-full border-t border-slate-700/50"
              style={{ bottom: `${(label / maxValue) * 100}%` }}
            />
          ))}

          {/* Bars */}
          <div className="w-full h-full flex justify-around items-end gap-4 px-2">
            {data.map(item => (
              <div key={item.label} className="flex-1 h-full flex flex-col items-center justify-end">
                <div className="font-bold text-indigo-300 mb-1">{~~(item.value / 1000)}k</div>
                <div 
                  className={`${item.color} w-full rounded-t-sm hover:opacity-80 transition-opacity`}
                  style={{ height: `${(item.value / maxValue) * 100}%` }}
                  title={`${item.label}: ${item.value.toLocaleString('de-DE')} kJ`}
                />
                <div className="mt-1 text-center">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnergyDensityDiagram;