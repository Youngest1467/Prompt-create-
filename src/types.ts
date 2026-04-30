export type Category = 'Content' | 'Coding' | 'Creative' | 'Business' | 'Academic';

export interface TemplateField {
  id: string;
  label: string;
  placeholder: string;
  type: 'text' | 'textarea' | 'select' | 'chips' | 'number';
  options?: string[];
  description?: string;
  value?: string;
}

export interface Template {
  id: string;
  name: string;
  category: Category;
  description: string;
  icon: string;
  fields: TemplateField[];
  promptTemplate: string;
}

export interface GeneratedPrompt {
  id: string;
  original: string;
  polished: string;
  timestamp: number;
}
