import React, { useState, useCallback } from 'react';
import StoryForm from './components/StoryForm';
import LoadingScreen from './components/LoadingScreen';
import Storybook from './components/Storybook';
import { generateStory } from './services/geminiService';
import type { StoryConfig, StoryPage } from './types';
import { AppState } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.FORM);
  const [storyConfig, setStoryConfig] = useState<StoryConfig | null>(null);
  const [storyPages, setStoryPages] = useState<StoryPage[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ message: string; page: number }>({ message: '', page: 0 });

  const handleCreateStory = useCallback(async (config: StoryConfig) => {
    setStoryConfig(config);
    setAppState(AppState.LOADING);
    setError(null);
    setProgress({ message: 'Gathering stardust...', page: 0 });
    
    try {
      const pages = await generateStory(config, (message, page) => {
        setProgress({ message, page });
      });
      setStoryPages(pages);
      setAppState(AppState.STORYBOOK);
    } catch (err) {
      console.error(err);
      setError('Oh no! A sleepy dragon snorted fire on our storybook. Please try again.');
      setAppState(AppState.FORM);
    }
  }, []);

  const handleRestart = () => {
    setAppState(AppState.FORM);
    setStoryConfig(null);
    setStoryPages([]);
    setError(null);
  };
  
  const handleCreateAnother = () => {
    setAppState(AppState.FORM);
    setStoryPages([]);
    setError(null);
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.FORM:
        return <StoryForm onSubmit={handleCreateStory} error={error} />;
      case AppState.LOADING:
        return <LoadingScreen progress={progress.message} page={progress.page} totalPages={storyConfig?.storyLength || 10} />;
      case AppState.STORYBOOK:
        return <Storybook pages={storyPages} onRestart={handleRestart} onCreateAnother={handleCreateAnother} languages={storyConfig?.languages || ['English']}/>;
      default:
        return <StoryForm onSubmit={handleCreateStory} error={error} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-slate-800 to-gray-900 text-gray-800 flex flex-col items-center justify-center p-4 selection:bg-purple-300 selection:text-purple-900">
      <main className="w-full max-w-2xl mx-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
