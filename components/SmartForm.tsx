import React, { useState, useEffect } from 'react';
import { Tool, InputField } from '../types';
import { X, Check, ClipboardList, Activity } from 'lucide-react';

interface SmartFormProps {
  tool: Tool;
  onSubmit: (formattedText: string) => void;
  onClose: () => void;
}

const SmartForm: React.FC<SmartFormProps> = ({ tool, onSubmit, onClose }) => {
  const [formData, setFormData] = useState<Record<string, string>>({});

  // Initialize default values
  useEffect(() => {
    const initialData: Record<string, string> = {};
    tool.inputs?.forEach(input => {
      if (input.defaultValue) {
        initialData[input.id] = input.defaultValue;
      }
    });
    setFormData(initialData);
  }, [tool]);

  const handleInputChange = (id: string, value: string) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let formattedMessage = `**بيانات النموذج الطبي المتقدم (${tool.name}):**\n`;
    
    // Group fields or just list them. For AI, list is fine.
    tool.inputs?.forEach((input) => {
      const value = formData[input.id];
      if (value && value.trim() !== '') {
        // Translate key if needed or keep label
        formattedMessage += `- **${input.label}:** ${value}\n`;
      }
    });

    onSubmit(formattedMessage);
  };

  if (!tool.inputs) return null;

  const getWidthClass = (width?: 'full' | 'half' | 'third') => {
    switch (width) {
      case 'half': return 'col-span-12 md:col-span-6';
      case 'third': return 'col-span-12 md:col-span-4';
      default: return 'col-span-12';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in font-cairo">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh] border border-gray-200">
        {/* Header */}
        <div className="bg-gradient-to-l from-teal-700 to-teal-600 px-6 py-4 flex items-center justify-between text-white shadow-md z-10">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
               <ClipboardList size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-none mb-1">نموذج إدخال متقدم</h3>
              <p className="text-xs text-teal-100 opacity-90">{tool.name} • {tool.category}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 bg-gray-50/50">
          <div className="grid grid-cols-12 gap-4 md:gap-6">
            {tool.inputs.map((field) => (
              <div key={field.id} className={`${getWidthClass(field.width)} flex flex-col`}>
                <label htmlFor={field.id} className="block text-sm font-bold text-gray-700 mb-2">
                  {field.label} {field.required && <span className="text-red-500">*</span>}
                </label>
                
                {field.type === 'textarea' ? (
                  <textarea
                    id={field.id}
                    required={field.required}
                    placeholder={field.placeholder}
                    className="w-full p-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow min-h-[100px] resize-y text-gray-800 shadow-sm"
                    value={formData[field.id] || ''}
                    onChange={(e) => handleInputChange(field.id, e.target.value)}
                  />
                ) : field.type === 'select' ? (
                  <div className="relative">
                    <select
                      id={field.id}
                      required={field.required}
                      className="w-full p-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none appearance-none cursor-pointer text-gray-800 shadow-sm"
                      value={formData[field.id] || ''}
                      onChange={(e) => handleInputChange(field.id, e.target.value)}
                    >
                      <option value="" disabled>اختر...</option>
                      {field.options?.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-xs">
                      ▼
                    </div>
                  </div>
                ) : field.type === 'radio' ? (
                  <div className="flex flex-wrap gap-2">
                     {field.options?.map((opt) => (
                        <label key={opt} className={`cursor-pointer px-4 py-2 rounded-lg border text-sm font-medium transition-all ${formData[field.id] === opt ? 'bg-teal-100 border-teal-500 text-teal-700' : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
                           <input 
                             type="radio" 
                             name={field.id} 
                             value={opt} 
                             checked={formData[field.id] === opt}
                             onChange={(e) => handleInputChange(field.id, e.target.value)}
                             className="hidden"
                           />
                           {opt}
                        </label>
                     ))}
                  </div>
                ) : (
                  <input
                    type={field.type}
                    id={field.id}
                    required={field.required}
                    placeholder={field.placeholder}
                    className="w-full p-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-shadow text-gray-800 shadow-sm"
                    value={formData[field.id] || ''}
                    onChange={(e) => handleInputChange(field.id, e.target.value)}
                  />
                )}
              </div>
            ))}
          </div>
        </form>

        {/* Footer */}
        <div className="p-4 border-t bg-white flex gap-3 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-10">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 px-4 rounded-xl text-gray-600 font-medium hover:bg-gray-100 transition-colors border border-gray-200"
          >
            إلغاء
          </button>
          <button
            onClick={handleSubmit}
            className="flex-[2] py-3 px-4 bg-teal-600 text-white rounded-xl font-bold hover:bg-teal-700 shadow-lg shadow-teal-200 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
          >
            <Activity size={20} />
            تحليل البيانات
          </button>
        </div>
      </div>
    </div>
  );
};

export default SmartForm;
