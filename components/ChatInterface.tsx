import React, { useRef, useEffect, useState } from 'react';
import { Message, Tool, ModelMode } from '../types';
import { Send, Image as ImageIcon, X, Bot, User, BrainCircuit, Zap, ClipboardList } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import SmartForm from './SmartForm';

interface ChatInterfaceProps {
  messages: Message[];
  currentTool: Tool | null;
  isLoading: boolean;
  onSendMessage: (text: string, image?: File) => void;
  onBack: () => void;
  modelMode: ModelMode;
  onToggleModel: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  currentTool,
  isLoading,
  onSendMessage,
  onBack,
  modelMode,
  onToggleModel
}) => {
  const [input, setInput] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [showSmartForm, setShowSmartForm] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if ((!input.trim() && !selectedImage) || isLoading) return;
    
    onSendMessage(input, selectedImage || undefined);
    setInput('');
    setSelectedImage(null);
  };

  const handleFormSubmit = (formattedText: string) => {
    onSendMessage(formattedText);
    setShowSmartForm(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedImage(e.target.files[0]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 relative">
      {/* Smart Form Modal */}
      {showSmartForm && currentTool && (
        <SmartForm 
          tool={currentTool} 
          onSubmit={handleFormSubmit} 
          onClose={() => setShowSmartForm(false)} 
        />
      )}

      {/* Header */}
      <div className="bg-white border-b px-4 py-3 flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full text-gray-600"
          >
            <X size={20} />
          </button>
          <div>
            <h2 className="font-bold text-gray-800">
              {currentTool ? currentTool.name : 'محادثة عامة'}
            </h2>
            <p className="text-xs text-gray-500">
              {currentTool ? currentTool.category : 'المساعد الطبي الذكي'}
            </p>
          </div>
        </div>

        {/* Model Toggle */}
        <button
          onClick={onToggleModel}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
            modelMode === 'pro'
              ? 'bg-purple-100 text-purple-700 border border-purple-200'
              : 'bg-yellow-100 text-yellow-700 border border-yellow-200'
          }`}
        >
          {modelMode === 'pro' ? (
            <>
              <BrainCircuit size={16} />
              <span>Pro (تفكير عميق)</span>
            </>
          ) : (
            <>
              <Zap size={16} />
              <span>Flash (سريع)</span>
            </>
          )}
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
            <Bot size={64} className="mb-4 text-teal-200" />
            <p>ابدأ المحادثة للحصول على المساعدة الطبية</p>
            {currentTool?.inputs && (
               <button 
                 onClick={() => setShowSmartForm(true)}
                 className="mt-4 px-6 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-bold hover:bg-teal-200 transition-colors flex items-center gap-2"
               >
                 <ClipboardList size={16} />
                 استخدم نموذج الإدخال السريع
               </button>
            )}
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user' ? 'bg-teal-600 text-white' : 'bg-white border border-gray-200 text-teal-600'
              }`}
            >
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            
            <div
              className={`max-w-[85%] lg:max-w-[75%] rounded-2xl px-4 py-3 shadow-sm ${
                msg.role === 'user'
                  ? 'bg-teal-600 text-white rounded-tr-none'
                  : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
              }`}
            >
               {msg.imageUrl && (
                <div className="mb-3">
                  <img src={msg.imageUrl} alt="User upload" className="max-h-60 rounded-lg border border-white/20" />
                </div>
              )}
              
              <div className={`prose ${msg.role === 'user' ? 'prose-invert' : 'prose-teal'} max-w-none text-sm leading-relaxed dir-rtl`}>
                 <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.text}</ReactMarkdown>
              </div>
              
              <div className={`text-[10px] mt-2 opacity-70 ${msg.role === 'user' ? 'text-teal-100' : 'text-gray-400'}`}>
                {msg.timestamp.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-3">
             <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-white border border-gray-200 text-teal-600 animate-pulse">
               <Bot size={16} />
             </div>
             <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-none px-4 py-3 shadow-sm">
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  {modelMode === 'pro' ? (
                     <>
                       <BrainCircuit size={16} className="animate-pulse text-purple-500" />
                       <span className="animate-pulse">جاري التفكير بعمق وتحليل الحالة...</span>
                     </>
                  ) : (
                    <>
                       <div className="flex gap-1">
                         <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-0"></span>
                         <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                         <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                       </div>
                    </>
                  )}
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t p-4">
        {selectedImage && (
           <div className="flex items-center gap-2 mb-2 p-2 bg-gray-50 rounded-lg w-fit border border-gray-200">
             <ImageIcon size={16} className="text-gray-500"/>
             <span className="text-xs text-gray-600 truncate max-w-[200px]">{selectedImage.name}</span>
             <button onClick={() => setSelectedImage(null)} className="text-red-500 hover:bg-red-50 rounded-full p-1">
               <X size={14} />
             </button>
           </div>
        )}
        <form onSubmit={handleSubmit} className="flex gap-2 items-end">
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            className="hidden"
            onChange={handleFileChange}
          />
          
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="p-3 text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
              title="إرفاق صورة"
            >
              <ImageIcon size={24} />
            </button>
            {currentTool?.inputs && (
              <button
                type="button"
                onClick={() => setShowSmartForm(true)}
                className="p-3 text-gray-500 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
                title="نموذج ذكي"
              >
                <ClipboardList size={24} />
              </button>
            )}
          </div>
          
          <div className="flex-1 bg-gray-100 rounded-xl px-4 py-2 focus-within:ring-2 focus-within:ring-teal-500/20 focus-within:bg-white border border-transparent focus-within:border-teal-500 transition-all">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder={modelMode === 'pro' ? 'صف الحالة السريرية المعقدة بالتفصيل...' : 'اكتب سؤالك الطبي هنا...'}
              className="w-full bg-transparent border-none outline-none resize-none text-gray-800 placeholder-gray-400 h-10 max-h-32 py-2"
              rows={1}
            />
          </div>

          <button
            type="submit"
            disabled={(!input.trim() && !selectedImage) || isLoading}
            className={`p-3 rounded-xl flex items-center justify-center transition-all duration-200 ${
              (!input.trim() && !selectedImage) || isLoading
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-teal-600 text-white hover:bg-teal-700 shadow-md hover:shadow-lg'
            }`}
          >
            <Send size={24} className={isLoading ? 'opacity-0' : 'opacity-100'} />
            {isLoading && (
              <div className="absolute w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            )}
          </button>
        </form>
        <p className="text-center text-[10px] text-gray-400 mt-2">
          نظام 21UMAS Nexus مساعد طبي، راجع النتائج دائمًا. الخصوصية محمية.
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
