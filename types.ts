export type ModelMode = 'flash' | 'pro';

export enum ToolCategory {
  CLINICAL = 'أدوات سريرية',
  GENIUS = 'أدوات النخبة',
  LABS_IMAGING = 'المختبر والأشعة',
  CALCULATORS = 'الحسابات والمقاييس',
}

export interface InputField {
  id: string;
  label: string;
  type: 'text' | 'number' | 'textarea' | 'select' | 'radio';
  options?: string[];
  placeholder?: string;
  required?: boolean;
  width?: 'full' | 'half' | 'third'; // For layout control
  defaultValue?: string;
}

export interface Tool {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: ToolCategory;
  systemPromptAddon: string;
  inputs?: InputField[];
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  isThinking?: boolean; // For UI state
  timestamp: Date;
  imageUrl?: string;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  currentTool: Tool | null; // null means Home/Dashboard
  modelMode: ModelMode;
}
