import React, { useState, useEffect } from 'react';
import { Tool, Message, ModelMode } from './types';
import { SYSTEM_INSTRUCTION_BASE } from './constants';
import { sendMessageToGemini } from './services/geminiService';
import ToolsGrid from './components/ToolsGrid';
import ChatInterface from './components/ChatInterface';
import { LayoutGrid, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [currentTool, setCurrentTool] = useState<Tool | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [modelMode, setModelMode] = useState<ModelMode>('flash');
  const [isChatMode, setIsChatMode] = useState(false);

  // Load API Key check
  useEffect(() => {
    if (!process.env.API_KEY) {
        alert("تحذير: مفتاح API غير موجود. يرجى التأكد من إضافته إلى ملف البيئة.");
    }
  }, []);

  const handleSelectTool = (tool: Tool) => {
    setCurrentTool(tool);
    setMessages([]); // Clear chat when switching tools usually better context
    setIsChatMode(true);
  };

  const handleBackToDashboard = () => {
    setCurrentTool(null);
    setIsChatMode(false);
  };

  const toggleModelMode = () => {
    setModelMode(prev => prev === 'flash' ? 'pro' : 'flash');
  };

  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // Remove data:image/png;base64, prefix for Gemini API if using inlineData.data
        // But the SDK expects standard base64 string without prefix for 'data' field
        const base64Data = result.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = error => reject(error);
    });
  };

  const handleSendMessage = async (text: string, image?: File) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date(),
      imageUrl: image ? URL.createObjectURL(image) : undefined
    };

    setMessages(prev => [...prev, newMessage]);
    setIsLoading(true);

    try {
      let imageBase64: string | undefined;
      let mimeType: string | undefined;

      if (image) {
        imageBase64 = await convertFileToBase64(image);
        mimeType = image.type;
      }

      // Construct system prompt: Base + Tool specific
      let systemPrompt = SYSTEM_INSTRUCTION_BASE;
      if (currentTool) {
        systemPrompt += `\n\n[أنت الآن تستخدم أداة: ${currentTool.name}]\n${currentTool.systemPromptAddon}`;
      } else {
        systemPrompt += `\n\nأنت في وضع المحادثة العامة.`;
      }

      const responseText = await sendMessageToGemini(
        text,
        modelMode,
        systemPrompt,
        imageBase64,
        mimeType
      );

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: "عذراً، حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-50 text-gray-900 font-cairo dir-rtl">
      {/* Sidebar / Mobile Header */}
      <aside className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-l border-gray-200 flex-shrink-0 flex md:flex-col justify-between p-4 sticky top-0 z-20 md:h-screen">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center text-white shadow-lg">
             <GraduationCap size={24} />
          </div>
          <div>
             <h1 className="font-bold text-lg leading-tight text-gray-800">21UMAS</h1>
             <p className="text-xs text-teal-600 font-semibold tracking-wide">Official Nexus</p>
          </div>
        </div>
        
        <div className="hidden md:block mt-8 flex-1">
           <button 
             onClick={handleBackToDashboard}
             className={`w-full text-right p-3 rounded-lg flex items-center gap-3 transition-colors ${!isChatMode ? 'bg-teal-50 text-teal-700 font-semibold' : 'hover:bg-gray-50 text-gray-600'}`}
           >
             <LayoutGrid size={20} />
             <span>لوحة التحكم</span>
           </button>
           
           <div className="mt-6 border-t pt-6">
             <h3 className="text-xs font-bold text-gray-400 px-3 mb-2">النظام النشط</h3>
             <div className="px-3">
                <div className={`p-3 rounded-xl border ${modelMode === 'pro' ? 'bg-purple-50 border-purple-200' : 'bg-yellow-50 border-yellow-200'}`}>
                   <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm font-bold ${modelMode === 'pro' ? 'text-purple-700' : 'text-yellow-700'}`}>
                        {modelMode === 'pro' ? 'Gemini 3 Pro' : 'Gemini 3 Flash'}
                      </span>
                      {modelMode === 'pro' ? '🧠' : '⚡'}
                   </div>
                   <p className="text-[10px] text-gray-500">
                     {modelMode === 'pro' ? 'تفكير عميق للحالات المعقدة' : 'استجابة سريعة للمهام المباشرة'}
                   </p>
                </div>
             </div>
           </div>
        </div>

        <div className="md:hidden">
            {isChatMode && (
                <button onClick={handleBackToDashboard} className="text-sm bg-gray-100 px-3 py-1 rounded-md">
                    رجوع
                </button>
            )}
        </div>
        
        <div className="hidden md:block text-[10px] text-gray-400 text-center">
            v1.0.0 Alpha • 21 Sept Univ
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-[calc(100vh-73px)] md:h-screen overflow-hidden relative">
        {isChatMode ? (
          <ChatInterface 
            messages={messages}
            currentTool={currentTool}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
            onBack={handleBackToDashboard}
            modelMode={modelMode}
            onToggleModel={toggleModelMode}
          />
        ) : (
          <div className="h-full overflow-y-auto scrollbar-hide">
             <ToolsGrid onSelectTool={handleSelectTool} />
             {/* General Chat Floating Button for Dashboard */}
             <div className="fixed bottom-6 left-6 md:right-auto md:left-10 z-30">
                <button
                   onClick={() => {
                     setCurrentTool(null);
                     setMessages([]);
                     setIsChatMode(true);
                   }}
                   className="bg-teal-600 text-white p-4 rounded-full shadow-xl hover:bg-teal-700 transition-transform hover:scale-105 flex items-center gap-2"
                >
                  <span className="font-bold hidden md:block px-2">محادثة عامة</span>
                  <div className="bg-white/20 p-1 rounded-full"><LayoutGrid size={20} /></div> 
                </button>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;