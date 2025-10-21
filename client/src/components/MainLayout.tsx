import { useState } from 'react';
import { Menu, X, BookOpen, CheckSquare, Target, Home, Calculator } from 'lucide-react';
import { Link } from 'wouter';

interface MainLayoutProps {
  children: React.ReactNode;
  currentSection?: 'home' | 'documentation' | 'tasks' | 'hits' | 'calculator';
}

export default function MainLayout({ children, currentSection = 'home' }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { id: 'home', label: 'Trang chủ', icon: Home, href: '/' },
    { id: 'documentation', label: 'Tài liệu', icon: BookOpen, href: '/documentation' },
    { id: 'tasks', label: 'Công việc', icon: CheckSquare, href: '/tasks' },
    { id: 'hits', label: 'Sản phẩm HITS', icon: Target, href: '/hits' },
    { id: 'calculator', label: 'Máy tính HITS', icon: Calculator, href: '/hits-calculator' },
  ];

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transition-all duration-300 flex flex-col`}
      >
        {/* Logo */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800">
          <a href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">H</span>
            </div>
            {sidebarOpen && <span className="font-bold text-lg">HITS</span>}
          </a>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </a>
            );
          })}
        </nav>

        {/* Toggle Button */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-6 py-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Nghiên cứu Phương pháp Giao dịch & Khung HITS
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Nghiên cứu toàn diện các phương pháp giao dịch và phát triển hệ thống tích hợp
          </p>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

