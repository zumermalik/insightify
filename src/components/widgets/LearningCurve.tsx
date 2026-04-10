import React from 'react';
import { cn } from '../../lib/utils';

interface Segment {
  startTime: string;
  label: 'Context' | 'Core Concept' | 'High Density';
  title: string;
  height: string; // Tailwind percentage like 'h-[30%]'
}

interface LearningCurveProps {
  segments: Segment[];
}

export const LearningCurve: React.FC<LearningCurveProps> = ({ segments }) => {
  const getSegmentColor = (label: string) => {
    switch (label) {
      case 'Context': return 'bg-[#1EAEDB] hover:bg-[#1EAEDB]/80'; // Blue
      case 'Core Concept': return 'bg-[#8B5CF6] hover:bg-[#8B5CF6]/80'; // Purple
      case 'High Density': return 'bg-[#F97316] hover:bg-[#F97316]/80'; // Orange
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="w-full mb-16">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-100">The Learning Curve</h3>
        <div className="flex gap-4 text-xs font-medium">
          <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#1EAEDB]"></div> Context</span>
          <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6]"></div> Core Concept</span>
          <span className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-[#F97316]"></div> High Density</span>
        </div>
      </div>
      
      {/* Chart Container */}
      <div className="bg-[#1F2023] p-6 rounded-2xl border border-[#333333] h-64 flex items-end gap-2 relative shadow-lg">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 pointer-events-none">
          <div className="border-b border-[#333333]/50 w-full h-0"></div>
          <div className="border-b border-[#333333]/50 w-full h-0"></div>
          <div className="border-b border-[#333333]/50 w-full h-0"></div>
        </div>
        
        {/* Interactive Bars */}
        <div className="w-full flex justify-between items-end h-full relative z-10 gap-3">
          {segments.map((segment, idx) => (
            <div 
              key={idx} 
              className={cn(
                "flex-1 rounded-t-lg transition-all duration-300 cursor-pointer relative group",
                getSegmentColor(segment.label),
                segment.height
              )}
            >
              {/* Tooltip on Hover */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-[#0F0F11] border border-[#333333] text-gray-200 text-xs py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl z-20">
                <span className="font-bold text-white">{segment.startTime}</span> - {segment.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};