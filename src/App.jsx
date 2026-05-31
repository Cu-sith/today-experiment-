import { useState } from 'react';
import TitleScreen from './components/TitleScreen';
import MoodSelect from './components/MoodSelect';
import ExperimentList from './components/ExperimentList';
import ExperimentDetail from './components/ExperimentDetail';
import ExperimentEnd from './components/ExperimentEnd';

export default function App() {
  const [screen, setScreen] = useState('title');
  const [experiments, setExperiments] = useState([]);
  const [selectedExperiment, setSelectedExperiment] = useState(null);

  const handleStart = () => {
    setScreen('mood');
  };

  const handleMoodSelect = (_mood, exps) => {
    setExperiments(exps);
    setScreen('list');
  };

  const handleExperimentSelect = (exp) => {
    setSelectedExperiment(exp);
    setScreen('detail');
  };

  const handleDone = () => {
    setScreen('end');
  };

  const handleRestart = () => {
    setSelectedExperiment(null);
    setExperiments([]);
    setScreen('mood');
  };

  return (
    <div className="app">
      {screen === 'title'  && <TitleScreen onStart={handleStart} />}
      {screen === 'mood'   && <MoodSelect onSelect={handleMoodSelect} />}
      {screen === 'list'   && <ExperimentList experiments={experiments} onSelect={handleExperimentSelect} />}
      {screen === 'detail' && <ExperimentDetail experiment={selectedExperiment} onDone={handleDone} />}
      {screen === 'end'    && <ExperimentEnd onRestart={handleRestart} />}
    </div>
  );
}
