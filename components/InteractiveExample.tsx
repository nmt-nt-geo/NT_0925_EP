import React from 'react';
import ArcherExample from './interactive/ArcherExample';
import BoxLiftExample from './interactive/BoxLiftExample';
import PendulumExample from './interactive/PendulumExample';
import DamExample from './interactive/DamExample';
import StairsExample from './interactive/StairsExample';
import BulbExample from './interactive/BulbExample';

interface InteractiveExampleProps {
  id: string;
}

const InteractiveExample: React.FC<InteractiveExampleProps> = ({ id }) => {
  const wrapperClass = "w-full h-52 bg-slate-900/70 flex flex-col items-center justify-center p-4 relative overflow-hidden text-slate-300";

  const renderExample = () => {
    switch (id) {
      case 'archer':
        return <ArcherExample />;
      case 'boxlift':
        return <BoxLiftExample />;
      case 'pendulum':
        return <PendulumExample />;
      case 'dam':
        return <DamExample />;
      case 'stairs':
        return <StairsExample />;
      case 'bulb':
        return <BulbExample />;
      default:
        return <p>Interactive example not found.</p>;
    }
  };

  return (
    <div className={wrapperClass}>
      {renderExample()}
    </div>
  );
};

export default InteractiveExample;
