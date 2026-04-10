import React from 'react';
import { cn } from '../../lib/utils';
import { exportToAnki } from '../../lib/exportUtils'; // <-- Only importing the function now

export interface Flashcard {
  front: string;
  back: string;
}

interface StudyDeckProps {
  cards: Flashcard[];
}

export const StudyDeck: React.FC<StudyDeckProps> = ({ cards }) => {
  return (
    <div className="w-full mt-12 mb-20">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-100 tracking-tight">Study Deck</h3>
        
        {/* Wire up the onClick event here */}
        <button 
          onClick={() => exportToAnki(cards, "Insightify_Master_Deck")}
          className="px-4 py-2 bg-[#1F2023] border border-[#333333] rounded-lg text-sm font-medium text-[#8B5CF6] hover:bg-[#8B5CF6]/10 hover:border-[#8B5CF6]/50 transition-all flex items-center gap-2 shadow-sm cursor-pointer"
        >
          Export to Anki 
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <div key={idx} className="h-52 group cursor-pointer" style={{ perspective: '1000px' }}>
            <div className="relative w-full h-full transition-all duration-500 shadow-lg hover:shadow-2xl rounded-2xl" style={{ transformStyle: 'preserve-3d' }}>
              <div className="absolute inset-0 bg-[#1F2023] rounded-2xl p-6 border border-[#333333] flex flex-col items-center justify-center text-center group-hover:[transform:rotateY(180deg)] transition-transform duration-700 ease-in-out" style={{ backfaceVisibility: 'hidden' }}>
                <p className="font-semibold text-lg text-gray-100">{card.front}</p>
                <span className="absolute bottom-4 right-4 text-xs text-gray-500">Hover to flip</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-[#1EAEDB] to-[#8B5CF6] rounded-2xl p-6 flex flex-col items-center justify-center text-center text-white [transform:rotateY(-180deg)] group-hover:[transform:rotateY(0deg)] transition-transform duration-700 ease-in-out" style={{ backfaceVisibility: 'hidden' }}>
                <p className="text-sm font-medium">{card.back}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};