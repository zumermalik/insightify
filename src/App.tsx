import React, { useState } from 'react';
import { PromptInputBox } from './components/ui/PromptInputBox';
import { StudyDeck } from './components/widgets/StudyDeck';
import { LearningCurve } from './components/widgets/LearningCurve';
import { analyzeVideoBackend, type InsightifyResponse } from './lib/llmService';

function App() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [resultData, setResultData] = useState<InsightifyResponse | null>(null);

  const handleAnalyze = async (url: string) => {
    setIsAnalyzing(true);
    try {
      // Calling our simulated backend service
      const data = await analyzeVideoBackend(url);
      setResultData(data);
    } catch (error) {
      console.error("Failed to analyze video:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#0F0F11] text-gray-100 overflow-hidden font-sans">
      
      {/* Sidebar Configuration */}
      <aside className="w-72 bg-[#17181A] border-r border-[#2A2B30] p-6 flex flex-col justify-between z-10 hidden md:flex">
        <div>
          <div className="flex items-center gap-3 mb-10">
            <div className="w-8 h-8 bg-gradient-to-br from-[#1EAEDB] to-[#8B5CF6] rounded-lg flex items-center justify-center shadow-lg">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">Insightify</h1>
          </div>
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Engine Config</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-1">OpenAI API Key</label>
              <input type="password" placeholder="sk-..." className="w-full px-3 py-2 bg-[#0F0F11] border border-[#333333] rounded-lg text-sm text-white focus:outline-none focus:border-[#8B5CF6] transition-all" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace */}
      <main className="flex-1 relative overflow-y-auto">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-br from-[#8B5CF6]/10 via-[#1EAEDB]/5 to-transparent -z-10 blur-3xl pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto p-6 md:p-12">
          
          <div className={`transition-all duration-700 ease-in-out ${resultData ? 'mb-12' : 'mt-24 md:mt-32 mb-16 text-center'}`}>
            {!resultData && (
              <>
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">Unlock Video Intelligence</h2>
                <p className="text-gray-400 mb-10 max-w-xl mx-auto text-base md:text-lg">Drop a YouTube link to generate learning curves, extract insights, and create study decks instantly.</p>
              </>
            )}
            
            <div className="max-w-2xl mx-auto">
              <PromptInputBox isLoading={isAnalyzing} onSend={handleAnalyze} placeholder="Paste YouTube URL here..." />
            </div>
          </div>

          {/* Render Results ONLY if data exists */}
          {resultData && (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
              <hr className="border-[#333333] mb-12" />

              <div className="mb-12">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{resultData.summary.title}</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {resultData.summary.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-[#8B5CF6]/10 text-[#8B5CF6] border border-[#8B5CF6]/20 rounded-full text-xs font-medium tracking-wide">
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed text-base md:text-lg mb-12">
                  {resultData.summary.description}
                </p>
              </div>

              <LearningCurve segments={resultData.learningCurve} />
              <StudyDeck cards={resultData.flashcards} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;