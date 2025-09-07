import React from 'react';

const WorkDiagram: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-xs text-slate-300">
      <div className="text-center mb-4">
        <p className="font-bold">Fall 1: Kraft und Weg sind parallel</p>
        <p className="text-green-400">W = F ⋅ s (Maximale Arbeit)</p>
      </div>
      <div className="relative w-48 h-10 mb-6">
        {/* Box */}
        <div className="w-10 h-10 bg-slate-600 absolute bottom-0 left-0" />
        {/* Arrow for Force */}
        <svg className="absolute left-10 top-1/2 -translate-y-1/2 w-32 h-4" viewBox="0 0 128 16">
          <defs>
            <marker id="arrowhead-green" markerWidth="5" markerHeight="3.5" refX="0" refY="1.75" orient="auto">
              <polygon points="0 0, 5 1.75, 0 3.5" fill="#4ade80" />
            </marker>
          </defs>
          <line x1="0" y1="8" x2="120" y2="8" stroke="#4ade80" strokeWidth="2" markerEnd="url(#arrowhead-green)" />
        </svg>
         <div className="absolute left-16 top-0 font-mono text-green-400">F</div>
         <div className="absolute -bottom-4 left-16 font-mono text-indigo-400">s (Weg)</div>
      </div>

      <div className="text-center mb-4">
        <p className="font-bold">Fall 2: Kraft und Weg sind senkrecht</p>
        <p className="text-red-400">W = 0 (Keine Arbeit)</p>
      </div>
       <div className="relative w-48 h-16">
        {/* Box */}
        <div className="w-10 h-10 bg-slate-600 absolute bottom-0 left-1/2 -translate-x-1/2" />
        {/* Arrow for Force */}
        <svg className="absolute left-1/2 -translate-x-1/2 bottom-10 w-4 h-12" viewBox="0 0 16 48">
          <defs>
            <marker id="arrowhead-red" markerWidth="5" markerHeight="3.5" refX="0" refY="1.75" orient="auto">
              <polygon points="0 0, 5 1.75, 0 3.5" fill="#f87171" />
            </marker>
          </defs>
          <line x1="8" y1="48" x2="8" y2="8" stroke="#f87171" strokeWidth="2" markerEnd="url(#arrowhead-red)" />
        </svg>
         <div className="absolute left-1/2 translate-x-1 top-0 font-mono text-red-400">F (Haltekraft)</div>
         <div className="absolute bottom-0 -right-2 font-mono text-indigo-400">s (Weg) →</div>
      </div>

    </div>
  );
};

export default WorkDiagram;
