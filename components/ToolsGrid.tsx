import React from 'react';
import { TOOLS } from '../constants';
import { Tool, ToolCategory } from '../types';
import * as Icons from 'lucide-react';

interface ToolsGridProps {
  onSelectTool: (tool: Tool) => void;
}

const ToolsGrid: React.FC<ToolsGridProps> = ({ onSelectTool }) => {
  // Group tools by category
  const categories = Object.values(ToolCategory);

  const getIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName];
    return IconComponent ? <IconComponent size={24} /> : <Icons.Activity size={24} />;
  };

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fade-in pb-24">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          مرحباً بك في <span className="text-teal-600">21UMAS Nexus</span>
        </h1>
        <p className="text-gray-500">اختر أداة للبدء، أو ابدأ محادثة عامة.</p>
      </div>

      {categories.map((category) => (
        <div key={category} className="space-y-4">
          <h2 className="text-xl font-bold text-gray-700 border-r-4 border-teal-500 pr-3">
            {category}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {TOOLS.filter((tool) => tool.category === category).map((tool) => (
              <button
                key={tool.id}
                onClick={() => onSelectTool(tool)}
                className="group bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl border border-gray-100 hover:border-teal-200 transition-all duration-300 flex flex-col items-start gap-4 hover:-translate-y-1 hover:scale-[1.02] text-right w-full relative overflow-hidden"
              >
                {/* Decorative background glow on hover */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-teal-50 rounded-full -translate-x-10 -translate-y-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl pointer-events-none" />

                <div className="p-3 bg-teal-50 text-teal-600 rounded-xl group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300 relative z-10">
                  {getIcon(tool.icon)}
                </div>
                <div className="relative z-10">
                  <h3 className="font-bold text-lg text-gray-900 group-hover:text-teal-700 transition-colors">{tool.name}</h3>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">{tool.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ToolsGrid;