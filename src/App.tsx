import { useState, useEffect } from 'react';
import { Menu, Copy, Check, Moon, Sun, Layers, Zap, Palette, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { componentsData } from './data/components';
import { cn } from './utils/cn';
import { Button } from './components/ui/Button';

const GithubIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
  </svg>
);

const Sidebar = ({ activeId, onSelect, isOpen, setIsOpen }: { 
  activeId: string | null, 
  onSelect: (id: string) => void, 
  isOpen: boolean,
  setIsOpen: (open: boolean) => void 
}) => {
  return (
    <aside className={cn(
      "fixed inset-y-0 left-0 z-50 w-64 bg-white/80 backdrop-blur-xl border-r border-zinc-200 transition-transform duration-300 lg:translate-x-0 dark:bg-zinc-950/80 dark:border-zinc-800",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      <div className="flex flex-col h-full">
        <div className="p-6 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800">
          <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
            <Layers className="w-5 h-5 text-white dark:text-black" />
          </div>
          <span className="font-bold text-xl tracking-tight">Nova UI</span>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          <div className="px-3 mb-2">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Getting Started</h3>
          </div>
          <button 
            onClick={() => { onSelect('introduction'); setIsOpen(false); }}
            className={cn(
              "w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
              activeId === 'introduction' || !activeId ? "bg-zinc-100 text-black dark:bg-zinc-800 dark:text-white" : "text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
            )}
          >
            Introduction
          </button>
          
          <div className="px-3 mb-2 mt-6">
            <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Components</h3>
          </div>
          {componentsData.map((comp) => (
            <button
              key={comp.id}
              onClick={() => { onSelect(comp.id); setIsOpen(false); }}
              className={cn(
                "w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                activeId === comp.id ? "bg-zinc-100 text-black dark:bg-zinc-800 dark:text-white" : "text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white"
              )}
            >
              {comp.name}
            </button>
          ))}
        </nav>
        
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800">
          <a 
            href="https://github.com" 
            className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            GitHub Repository
          </a>
        </div>
      </div>
    </aside>
  );
};

const CodeBlock = ({ code }: { code: string }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <pre className="p-4 rounded-xl bg-zinc-950 text-zinc-100 overflow-x-auto text-sm font-mono border border-zinc-800">
        <code>{code}</code>
      </pre>
      <button
        onClick={copyToClipboard}
        className="absolute top-3 right-3 p-2 rounded-lg bg-zinc-800/50 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-zinc-800"
      >
        {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
};

const IntroPage = () => (
  <div className="space-y-12">
    <div className="space-y-4">
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight">
        Build faster with <span className="bg-gradient-to-r from-zinc-500 to-black bg-clip-text text-transparent dark:from-white dark:to-zinc-500">Nova UI</span>.
      </h1>
      <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
        A premium, modular component library built with React, TypeScript, and Tailwind CSS. Designed for high-performance applications with a focus on aesthetics and accessibility.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button size="lg" className="rounded-full">Get Started</Button>
        <Button size="lg" variant="outline" className="rounded-full">
          <GithubIcon className="w-4 h-4 mr-2" />
          Star on GitHub
        </Button>
      </div>

      <div className="pt-8">
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-mono text-zinc-600 dark:text-zinc-400">
          <span className="text-zinc-400">$</span>
          <span>npm install @nova-ui/react</span>
          <button onClick={() => navigator.clipboard.writeText('npm install @nova-ui/react')} className="ml-2 hover:text-black dark:hover:text-white transition-colors">
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { icon: Zap, title: "Blazing Fast", desc: "Optimized for performance and zero runtime overhead." },
        { icon: Palette, title: "Themable", desc: "Easily customizable with Tailwind CSS and CSS variables." },
        { icon: Package, title: "Atomic", desc: "Tiny, independent components that work together seamlessly." },
      ].map((feature, i) => (
        <div key={i} className="p-6 rounded-2xl border border-zinc-200 bg-zinc-50/50 dark:border-zinc-800 dark:bg-zinc-900/50">
          <feature.icon className="w-8 h-8 mb-4 text-zinc-900 dark:text-white" />
          <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">{feature.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

const Documentation = ({ activeId }: { activeId: string | null }) => {
  const component = componentsData.find(c => c.id === activeId);

  if (!activeId || activeId === 'introduction') {
    return <IntroPage />;
  }

  if (!component) return null;

  return (
    <motion.div
      key={component.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-10"
    >
      <div className="space-y-4">
        <h1 className="text-4xl font-bold tracking-tight">{component.name}</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400">{component.description}</p>
      </div>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Usage</h2>
        <CodeBlock code={component.usage} />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Example</h2>
        <div className="p-10 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex items-center justify-center">
          {component.example}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Props</h2>
        <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
          <table className="w-full text-sm text-left">
            <thead className="bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-3 font-semibold text-zinc-900 dark:text-white">Prop</th>
                <th className="px-6 py-3 font-semibold text-zinc-900 dark:text-white">Type</th>
                <th className="px-6 py-3 font-semibold text-zinc-900 dark:text-white">Default</th>
                <th className="px-6 py-3 font-semibold text-zinc-900 dark:text-white">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {component.props.map((prop) => (
                <tr key={prop.name} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-blue-600 dark:text-blue-400">{prop.name}</td>
                  <td className="px-6 py-4 font-mono text-xs text-purple-600 dark:text-purple-400">{prop.type}</td>
                  <td className="px-6 py-4 font-mono text-xs text-zinc-500">{prop.default || '-'}</td>
                  <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">{prop.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </motion.div>
  );
};

const Header = ({ onMenuToggle, isDarkMode, setIsDarkMode }: { 
  onMenuToggle: () => void,
  isDarkMode: boolean,
  setIsDarkMode: (dark: boolean) => void 
}) => (
  <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-zinc-200 dark:bg-zinc-950/80 dark:border-zinc-800">
    <div className="flex h-16 items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 lg:hidden">
          <Layers className="w-5 h-5" />
          <span className="font-bold tracking-tight text-lg">Nova UI</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="p-2 rounded-lg bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 transition-colors"
        >
          {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
        <a 
          href="https://github.com" 
          className="p-2 rounded-lg bg-black text-white dark:bg-white dark:text-black hover:opacity-80 transition-opacity"
        >
          <GithubIcon className="w-5 h-5" />
        </a>
      </div>
    </div>
  </header>
);

export default function App() {
  const [activeId, setActiveId] = useState<string | null>('introduction');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeId]);

  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50 selection:bg-zinc-950 selection:text-white dark:selection:bg-white dark:selection:text-zinc-950 transition-colors duration-300">
      <Sidebar 
        activeId={activeId} 
        onSelect={setActiveId} 
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      
      <div className="lg:pl-64">
        <Header 
          onMenuToggle={() => setIsSidebarOpen(true)} 
          isDarkMode={isDarkMode} 
          setIsDarkMode={setIsDarkMode} 
        />

        <main className="min-h-[calc(100vh-64px)]">
          <div className="max-w-4xl mx-auto px-6 py-12 lg:px-12 lg:py-20">
            <Documentation activeId={activeId} />
            
            <footer className="mt-32 pt-12 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-zinc-500">
              <p>© 2024 Nova UI. Built for the modern web.</p>
              <div className="flex gap-6">
                <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Documentation</a>
                <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Components</a>
                <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy</a>
              </div>
            </footer>
          </div>
        </main>
      </div>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>
    </div>
  );
}
