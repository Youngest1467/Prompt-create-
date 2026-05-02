import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Search, 
  LayoutGrid, 
  FileText, 
  Code2, 
  Share2, 
  Mail, 
  TestTube,
  ChevronRight,
  Clipboard,
  Check,
  History,
  Info,
  X,
  Menu,
  LogIn,
  LogOut,
  User as UserIcon,
  Zap,
  Rocket,
  BookOpen,
  Calendar,
  Clock,
  ArrowLeft
} from 'lucide-react';
import { TEMPLATES } from './data/templates';
import { Template, Category, GeneratedPrompt } from './types';
import { polishPrompt } from './lib/gemini';
import { useAuth } from './contexts/AuthContext';
import { signInWithGoogle, auth, savePromptToHistory, getUserHistory } from './lib/firebase';
import { signOut } from 'firebase/auth';

import { AdUnit } from './components/AdUnit';

const CATEGORIES: Category[] = ['Content', 'Coding', 'Creative', 'Business', 'Academic'];

const ICON_MAP: Record<string, any> = {
  FileText,
  Share2,
  Code2,
  TestTube,
  Sparkles,
  Mail,
  Rocket,
  BookOpen
};

export default function App() {
  const { user, profile } = useAuth();
  const [isGuest, setIsGuest] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [isPolishing, setIsPolishing] = useState(false);
  const [generatedPrompt, setGeneratedPrompt] = useState<GeneratedPrompt | null>(null);
  const [copyStatus, setCopyStatus] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [history, setHistory] = useState<any[]>([]);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // --- Effects ---
  useEffect(() => {
    if (user) {
      const unsubscribe = getUserHistory(user.uid, (data) => {
        setHistory(data);
      });
      return () => unsubscribe();
    } else {
      setHistory([]);
    }
  }, [user]);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // --- Actions ---
  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
    setGeneratedPrompt(null);
    setFormValues({});
    setCopyStatus(false);
  };

  const handleInputChange = (fieldId: string, value: string) => {
    setFormValues(prev => ({ ...prev, [fieldId]: value }));
  };

  const generateBasePrompt = () => {
    if (!selectedTemplate) return '';
    let prompt = selectedTemplate.promptTemplate;
    selectedTemplate.fields.forEach(field => {
      const value = formValues[field.id] || `[${field.label}]`;
      prompt = prompt.replace(`{${field.id}}`, value);
    });
    return prompt;
  };

  const handleGenerate = async () => {
    const base = generateBasePrompt();
    if (!base || base.trim() === '') {
      setToast({ message: 'Input fields are empty.', type: 'info' });
      return;
    }

    setIsPolishing(true);
    try {
      const polished = await polishPrompt(base);
      if (polished === base) {
        // This might happen if API key is missing or error occurred silently in service
        setToast({ message: 'Generation failed. Using base prompt.', type: 'info' });
      } else {
        setToast({ message: 'Prompt polished & saved!', type: 'success' });
      }
      
      const newPrompt = {
        id: Math.random().toString(36).substr(2, 9),
        original: base,
        polished,
        timestamp: Date.now()
      };
      setGeneratedPrompt(newPrompt);
      
      if (user) {
        await savePromptToHistory(user.uid, base, polished, selectedTemplate?.id);
      }
    } catch (error) {
      console.error("Generate error:", error);
      setToast({ message: 'Error polishing prompt.', type: 'info' });
    } finally {
      setIsPolishing(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setToast({ message: 'Copied to clipboard!', type: 'success' });
  };

  const handleShare = async () => {
    if (!generatedPrompt) return;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Polished Prompt',
          text: generatedPrompt.polished,
        });
        setToast({ message: 'Shared successfully!', type: 'success' });
      } catch (err) {
        // Silently handle cancel
      }
    } else {
      copyToClipboard(generatedPrompt.polished);
    }
  };

  const filteredTemplates = TEMPLATES.filter(t => {
    const matchesCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- Landing View ---
  if (!user && !isGuest) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(109,40,217,0.05),transparent)] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full text-center space-y-12 relative z-10"
        >
          <div className="flex flex-col items-center gap-6">
            <motion.div 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12 }}
              className="w-20 h-20 bg-accent rounded-[2rem] flex items-center justify-center shadow-2xl shadow-accent/40"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
            
            <div className="space-y-4">
              <h1 className="font-display text-6xl font-bold tracking-tight text-zinc-900">
                Craft Perfect <span className="italic text-accent">Prompts</span>
              </h1>
              <p className="text-zinc-500 text-xl max-w-md mx-auto leading-relaxed">
                Unlock the full potential of AI with curated templates and intelligent polishing.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button 
              onClick={() => signInWithGoogle()}
              className="group relative flex items-center justify-center gap-3 px-8 py-4 bg-zinc-900 text-white rounded-2xl font-bold text-sm tracking-widest uppercase hover:bg-accent transition-all overflow-hidden shadow-xl"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <LogIn className="w-4 h-4 relative z-10" />
              <span className="relative z-10">Sign In with Google</span>
            </button>
            <button 
              onClick={() => setIsGuest(true)}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-white border border-border text-zinc-600 rounded-2xl font-bold text-sm tracking-widest uppercase hover:border-zinc-400 transition-all hover:bg-zinc-50 shadow-sm"
            >
              <span>Continue as Guest</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="pt-8 flex items-center justify-center gap-8 border-t border-border/50">
            {[
              { icon: FileText, label: 'Content' },
              { icon: Code2, label: 'Coding' },
              { icon: Sparkles, label: 'Creative' }
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-2 text-zinc-400">
                <feature.icon className="w-4 h-4" />
                <span className="text-[10px] uppercase font-bold tracking-widest">{feature.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Floating elements */}
        <motion.div 
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-10 w-12 h-12 bg-white border border-border rounded-xl shadow-lg flex items-center justify-center -rotate-12 opacity-50"
        >
          <Code2 className="w-6 h-6 text-accent" />
        </motion.div>
        <motion.div 
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-10 w-12 h-12 bg-white border border-border rounded-xl shadow-lg flex items-center justify-center rotate-12 opacity-50"
        >
          <Mail className="w-6 h-6 text-accent" />
        </motion.div>
      </div>
    );
  }

  // --- App Main View ---
  return (
    <div className="min-h-screen bg-bg flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-6 py-4 border-b border-border bg-white/80 backdrop-blur-md sticky top-0 z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl">PromptCraft</span>
        </div>
        <div className="flex items-center gap-3">
          {user && (
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="w-8 h-8 rounded-full overflow-hidden border border-border"
            >
              <img src={user.photoURL || ''} alt="" className="w-full h-full object-cover" />
            </button>
          )}
          {!user && (
            <button onClick={() => signInWithGoogle()} className="p-2 text-zinc-400">
              <UserIcon className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Sidebar / Profile Drawer on Mobile */}
      <aside className={`
        fixed inset-0 z-50 bg-white md:border-r md:border-border transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:w-72 md:flex flex-col
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between p-8 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/20">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-display font-bold text-2xl leading-none">PromptCraft</h1>
              <p className="text-[10px] text-zinc-400 uppercase tracking-widest mt-1">Prompt Studio</p>
            </div>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-2 text-zinc-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 md:p-6 space-y-8 mt-16 md:mt-0">
          <div>
            {!user ? (
              <div className="mb-8 px-3">
                <button 
                  onClick={() => signInWithGoogle()}
                  className="w-full flex items-center justify-center gap-3 bg-accent text-white py-3 rounded-xl font-bold text-sm hover:bg-black transition-all shadow-lg shadow-accent/20"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In with Google
                </button>
                <p className="text-[10px] text-zinc-400 mt-2 text-center uppercase tracking-widest">To save your history</p>
              </div>
            ) : (
              <div className="mb-8 px-3 flex items-center gap-3 p-3 bg-zinc-50 rounded-2xl border border-border">
                <img src={user.photoURL || ''} alt="" className="w-8 h-8 rounded-full border border-white" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate">{user.displayName}</p>
                  <button onClick={() => signOut(auth)} className="text-[10px] text-zinc-400 hover:text-red-500 uppercase font-bold tracking-widest flex items-center gap-1">
                    <LogOut className="w-2 h-2" /> Sign Out
                  </button>
                </div>
              </div>
            )}

            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-3 mb-3 block">Categories</label>
            <div className="space-y-1">
              <button 
                onClick={() => { setSelectedCategory('All'); setIsSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${selectedCategory === 'All' ? 'bg-accent/10 text-accent' : 'text-zinc-600 hover:bg-zinc-100'}`}
              >
                <LayoutGrid className="w-4 h-4" />
                All Templates
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); setIsSidebarOpen(false); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${selectedCategory === cat ? 'bg-accent/10 text-accent' : 'text-zinc-600 hover:bg-zinc-100'}`}
                >
                  {cat === 'Content' && <FileText className="w-4 h-4" />}
                  {cat === 'Coding' && <Code2 className="w-4 h-4" />}
                  {cat === 'Creative' && <Sparkles className="w-4 h-4" />}
                  {cat === 'Business' && <Mail className="w-4 h-4" />}
                  {cat === 'Academic' && <Info className="w-4 h-4" />}
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <label className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest px-3 mb-3 block">Quick Actions</label>
            <button 
              onClick={() => { setIsHistoryOpen(true); setIsSidebarOpen(false); }}
              disabled={!user}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${!user ? 'opacity-50 cursor-not-allowed text-zinc-400' : 'text-zinc-600 hover:bg-zinc-100'}`}
            >
              <History className="w-4 h-4" />
              Recent History
            </button>
          </div>
        </nav>

        <div className="p-6 border-t border-border mt-auto">
          <AdUnit className="mb-6" />
          <div className="bg-zinc-50 rounded-xl p-4 border border-border">
            <p className="text-xs text-zinc-500 leading-relaxed italic">
              "Master the art of prompting with our curated collection of elite AI templates."
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#F8F7F4]/50 mb-20 md:mb-0 p-6 md:p-12 relative">
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-12">
          
          {/* Header Area */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-tight">
                Explore <span className="italic text-accent">Templates</span>
              </h2>
              <p className="text-zinc-500 mt-2 text-base md:text-lg">Select a starting point for your next great generation.</p>
            </div>
            
            <div className="relative w-full md:w-96 group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 transition-colors group-focus-within:text-accent" />
              <input 
                type="text" 
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-4 md:py-3.5 bg-white border border-border rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all shadow-sm"
              />
            </div>
          </div>

          {!selectedTemplate && (
            <div className="md:hidden -mx-6 px-6 overflow-x-auto scroller-hide pb-2">
              <div className="flex items-center gap-2 w-max">
                <button 
                  onClick={() => setSelectedCategory('All')}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${selectedCategory === 'All' ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'bg-white border border-border text-zinc-500'}`}
                >
                  All
                </button>
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-accent text-white shadow-lg shadow-accent/20' : 'bg-white border border-border text-zinc-500'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Grid of Templates */}
          <AdUnit className="w-full h-auto py-4 md:hidden" />
          <AnimatePresence mode="wait">
            {isHistoryOpen ? (
              <motion.div 
                key="history"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setIsHistoryOpen(false)}
                    className="p-2 hover:bg-zinc-200 rounded-full transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <div>
                    <h3 className="font-display font-bold text-3xl">Recent <span className="italic text-accent">History</span></h3>
                    <p className="text-zinc-500 text-sm">Your previously generated and polished prompts.</p>
                  </div>
                </div>

                {history.length === 0 ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white border border-border border-dashed p-16 md:p-32 rounded-[3rem] flex flex-col items-center justify-center text-center space-y-6"
                  >
                    <div className="w-20 h-20 bg-zinc-50 rounded-3xl flex items-center justify-center shadow-sm">
                      <History className="w-10 h-10 text-zinc-200" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-display font-medium text-xl text-zinc-900">Your history is empty</p>
                      <p className="text-zinc-500 max-w-sm mx-auto">Start polishing prompts using our templates to see them appear here across your devices.</p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {history.map((item, index) => (
                      <motion.div 
                        key={item.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="bg-white border border-border p-8 rounded-[2rem] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl rounded-full -mr-16 -mt-16 group-hover:bg-accent/10 transition-colors" />
                        
                        <div className="flex flex-col h-full gap-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-zinc-50 rounded-xl flex items-center justify-center border border-border">
                                {TEMPLATES.find(t => t.id === item.templateId) ? (
                                  React.createElement(ICON_MAP[TEMPLATES.find(t => t.id === item.templateId)!.icon] || Sparkles, {
                                    className: "w-5 h-5 text-accent"
                                  })
                                ) : <Zap className="w-5 h-5 text-accent" />}
                              </div>
                              <div className="flex flex-col">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                                  {item.templateId?.replace('-', ' ')}
                                </span>
                                <span className="text-[10px] text-zinc-400">
                                  {new Date(item.timestamp).toLocaleDateString()}
                                </span>
                              </div>
                            </div>
                            <button 
                              onClick={() => copyToClipboard(item.polished)}
                              className="p-2.5 bg-zinc-50 border border-border rounded-xl text-zinc-400 hover:text-accent hover:border-accent/20 transition-all active:scale-95"
                            >
                              <Clipboard className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-sm text-zinc-700 line-clamp-4 leading-relaxed font-medium">
                            {item.polished}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
                
                <AdUnit format="native" />
              </motion.div>
            ) : !selectedTemplate ? (
              <motion.div 
                key="grid"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredTemplates.map((template, idx) => {
                  const IconComp = ICON_MAP[template.icon] || Sparkles;
                  return (
                    <motion.button
                      key={template.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0, transition: { delay: idx * 0.05 } }}
                      onClick={() => handleTemplateSelect(template)}
                      className="group text-left p-6 bg-white border border-border rounded-3xl hover:border-accent/50 transition-all hover:shadow-2xl hover:shadow-accent/5 flex flex-col h-full relative overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -mr-16 -mt-16 group-hover:scale-110 transition-transform" />
                      
                      <div className="w-12 h-12 bg-zinc-50 text-zinc-900 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                        <IconComp className="w-6 h-6" />
                      </div>
                      
                      <div className="flex-1 relative z-10">
                        <div className="flex items-center gap-2">
                          <h3 className="font-bold text-lg text-zinc-900 group-hover:text-accent transition-colors">{template.name}</h3>
                        </div>
                        <p className="text-zinc-500 text-sm mt-2 leading-relaxed line-clamp-2">{template.description}</p>
                      </div>

                      <div className="mt-8 flex items-center justify-between text-xs font-bold uppercase tracking-widest text-zinc-400 group-hover:text-accent transition-colors">
                        <span>{template.category}</span>
                        <ChevronRight className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.button>
                  );
                })}
              </motion.div>
            ) : (
              /* Selected Template Editor */
              <motion.div 
                key="editor"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setSelectedTemplate(null)}
                    className="p-2 hover:bg-zinc-200 rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent soft-accent rounded-xl flex items-center justify-center">
                      {React.createElement(ICON_MAP[selectedTemplate.icon] || Sparkles, { className: "w-5 h-5 text-accent" })}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl">{selectedTemplate.name}</h3>
                      <p className="text-zinc-500 text-sm">{selectedTemplate.description}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
                  {/* Form */}
                  <div className="bg-white border border-border p-6 md:p-8 rounded-3xl shadow-sm space-y-6">
                    {selectedTemplate.fields.map(field => (
                      <div key={field.id} className="space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest">{field.label}</label>
                        {field.type === 'textarea' ? (
                          <textarea 
                            placeholder={field.placeholder}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                            className="w-full p-4 bg-zinc-50 border border-border rounded-xl text-sm min-h-[120px] focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all leading-relaxed"
                          />
                        ) : field.type === 'select' ? (
                          <div className="relative group">
                            <select
                              value={formValues[field.id] || ''}
                              onChange={(e) => handleInputChange(field.id, e.target.value)}
                              className="w-full p-4 bg-zinc-50 border border-border rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all appearance-none cursor-pointer pr-10"
                            >
                              <option value="" disabled>{field.placeholder}</option>
                              {field.options?.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                              ))}
                            </select>
                            <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 rotate-90" />
                          </div>
                        ) : (
                          <input 
                            type={field.type}
                            placeholder={field.placeholder}
                            value={formValues[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                            className="w-full p-4 bg-zinc-50 border border-border rounded-xl text-sm focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all h-14"
                          />
                        )}
                      </div>
                    ))}

                    <div className="md:relative">
                      <button 
                        onClick={handleGenerate}
                        disabled={isPolishing}
                        className="w-full py-5 bg-accent text-white rounded-2xl font-bold text-sm tracking-widest uppercase hover:bg-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent/20 disabled:opacity-50"
                      >
                        {isPolishing ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            AI Polishing...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-4 h-4" />
                            Generate & Polish
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Output Preview */}
                  <div className="space-y-6">
                    <div className="bg-zinc-900 border border-zinc-800 p-6 md:p-8 rounded-3xl shadow-2xl relative min-h-[300px] flex flex-col group">
                      <div className="flex items-center justify-between mb-6">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Generated Output</label>
                        <div className="flex gap-2">
                          <div className="w-2 h-2 rounded-full bg-red-500/50" />
                          <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                          <div className="w-2 h-2 rounded-full bg-green-500/50" />
                        </div>
                      </div>

                      <div className="flex-1 font-mono text-sm leading-relaxed text-zinc-300">
                        {isPolishing ? (
                          <div className="space-y-4 animate-pulse">
                            <div className="h-4 bg-zinc-800 rounded w-full" />
                            <div className="h-4 bg-zinc-800 rounded w-[90%]" />
                            <div className="h-4 bg-zinc-800 rounded w-[95%]" />
                            <div className="h-4 bg-zinc-800 rounded w-[70%]" />
                          </div>
                        ) : generatedPrompt ? (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="whitespace-pre-wrap"
                          >
                            {generatedPrompt.polished}
                          </motion.div>
                        ) : (
                          <div className="flex flex-col items-center justify-center h-full text-zinc-600 italic">
                            <p>Fill out the fields to preview your prompt.</p>
                            <p className="text-[10px] uppercase tracking-wider mt-4">Real-time preview enabled</p>
                          </div>
                        )}
                      </div>

                      {generatedPrompt && (
                        <div className="mt-8 pt-6 border-t border-zinc-800/50 flex justify-end gap-3">
                          <button 
                            onClick={handleShare}
                            className="p-3 bg-zinc-800 text-zinc-400 rounded-xl hover:text-white transition-colors"
                            title="Share Prompt"
                          >
                            <Share2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => copyToClipboard(generatedPrompt.polished)}
                            className="flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-black transition-all shadow-xl shadow-accent/20"
                          >
                            <Clipboard className="w-4 h-4" />
                            Copy Prompt
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="bg-accent/5 border border-accent/10 p-6 rounded-2xl">
                      <div className="flex gap-4">
                        <Info className="w-5 h-5 text-accent shrink-0" />
                        <p className="text-xs text-zinc-600 leading-relaxed">
                          <strong className="text-zinc-900 block mb-1 uppercase tracking-wider">Expert Tip</strong>
                          Our AI Polisher adds persona constraints and structural formatting to ensure high-quality, reproducible outputs across all LLM models including Gemini, GPT-4, and Claude.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Floating Bottom Nav */}
      <nav className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white/90 backdrop-blur-xl border border-border rounded-2xl shadow-2xl z-40 px-2 py-2 flex items-center justify-around ring-1 ring-black/5">
        <button 
          onClick={() => { setSelectedTemplate(null); setSelectedCategory('All'); }}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${!selectedTemplate && selectedCategory === 'All' ? 'text-accent' : 'text-zinc-400'}`}
        >
          <LayoutGrid className="w-5 h-5" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Explore</span>
        </button>
        <div className="w-px h-8 bg-zinc-100 mx-2" />
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="flex flex-col items-center gap-1 p-2 text-zinc-400 rounded-xl"
        >
          <UserIcon className="w-5 h-5" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
        </button>
      </nav>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: 100, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 100, x: '-50%' }}
            className="fixed bottom-24 md:bottom-12 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3 bg-zinc-900 text-white px-6 py-4 rounded-2xl shadow-2xl border border-white/10 min-w-[300px]"
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${toast.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-accent/20 text-accent'}`}>
              {toast.type === 'success' ? <Check className="w-4 h-4" /> : <Info className="w-4 h-4" />}
            </div>
            <p className="text-sm font-bold tracking-tight">{toast.message}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative background elements */}
      <div className="fixed top-0 right-0 w-[50vw] h-[50vw] bg-accent/5 blur-[120px] rounded-full -mr-[25vw] -mt-[25vw] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[40vw] h-[40vw] bg-accent/5 blur-[100px] rounded-full -ml-[20vw] -mb-[20vw] pointer-events-none" />
    </div>
  );
}
