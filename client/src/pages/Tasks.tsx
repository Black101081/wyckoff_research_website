import { useState } from 'react';
import { CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import Footer from '@/components/Footer';

export default function Tasks() {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    knowledge: true,
    market: false,
    backtesting: false,
    documentation: false
  });

  const toggleCategory = (id: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const categories = [
    {
      id: 'knowledge',
      name: 'Knowledge & Theory',
      progress: 100,
      status: 'completed',
      items: [
        { task: '5 Trading Methods Research', completed: true },
        { task: 'Framework Integration Study', completed: true },
        { task: 'Risk Management Principles', completed: true },
        { task: 'Backtesting Methodology', completed: true },
        { task: 'Trading Psychology', completed: true }
      ]
    },
    {
      id: 'market',
      name: 'Market Analysis',
      progress: 30,
      status: 'in-progress',
      items: [
        { task: 'Cryptocurrency Market Analysis', completed: true },
        { task: 'Forex Market Analysis', completed: true },
        { task: 'Stock Market Analysis', completed: false },
        { task: 'Commodities Market Analysis', completed: false }
      ]
    },
    {
      id: 'backtesting',
      name: 'Backtesting & Deployment',
      progress: 0,
      status: 'not-started',
      items: [
        { task: 'Historical Data Collection', completed: false },
        { task: 'Backtesting Implementation', completed: false },
        { task: 'Results Analysis', completed: false },
        { task: 'Parameter Optimization', completed: false },
        { task: 'Live Trading Setup', completed: false }
      ]
    },
    {
      id: 'documentation',
      name: 'Documentation & Web',
      progress: 70,
      status: 'in-progress',
      items: [
        { task: 'GitBook Structure', completed: true },
        { task: 'Website Redesign', completed: true },
        { task: 'Database Integration', completed: true },
        { task: 'API Development', completed: false },
        { task: 'Mobile Optimization', completed: false }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400';
      case 'in-progress':
        return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400';
      case 'not-started':
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-400';
      default:
        return '';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completed';
      case 'in-progress':
        return 'In Progress';
      case 'not-started':
        return 'Not Started';
      default:
        return '';
    }
  };

  const totalProgress = Math.round(
    (categories.reduce((sum, cat) => sum + cat.progress, 0) / categories.length)
  );

  return (
    <MainLayout currentSection="tasks">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            ✅ Tasks & Progress
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Project management and progress tracking for HITS Framework development
          </p>
        </div>

        {/* Overall Progress */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardHeader>
            <CardTitle className="text-lg">Overall Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-slate-900 dark:text-white">
                  {totalProgress}% Complete
                </span>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {categories.filter(c => c.progress === 100).length}/{categories.length} categories
                </span>
              </div>
              <Progress value={totalProgress} className="h-3" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              {categories.map((cat) => (
                <div key={cat.id} className="text-center">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {cat.progress}%
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 truncate">
                    {cat.name}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Categories */}
        <div className="space-y-4">
          {categories.map((category) => (
            <Card key={category.id} className="border-slate-200 dark:border-slate-800">
              <button
                onClick={() => toggleCategory(category.id)}
                className="w-full text-left"
              >
                <CardHeader className="pb-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(category.status)}`}>
                          {getStatusLabel(category.status)}
                        </div>
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                      </div>
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {category.progress}%
                      </span>
                    </div>
                    <Progress value={category.progress} className="h-2" />
                  </div>
                </CardHeader>
              </button>

              {expandedCategories[category.id] && (
                <CardContent className="space-y-2 border-t border-slate-200 dark:border-slate-800">
                  {category.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                    >
                      {item.completed ? (
                        <CheckCircle2 size={20} className="text-green-500 flex-shrink-0" />
                      ) : (
                        <Circle size={20} className="text-slate-300 dark:text-slate-600 flex-shrink-0" />
                      )}
                      <span className={`${item.completed ? 'line-through text-slate-500' : 'text-slate-700 dark:text-slate-300'}`}>
                        {item.task}
                      </span>
                    </div>
                  ))}
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Timeline */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-lg">📅 Timeline & Milestones</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mt-1.5"></div>
                  <div className="w-0.5 h-12 bg-green-200 dark:bg-green-900/30"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">Phase 1 & 2: Completed</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Knowledge & Framework (8 weeks)</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-blue-500 mt-1.5"></div>
                  <div className="w-0.5 h-12 bg-blue-200 dark:bg-blue-900/30"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">Phase 3: In Progress</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Market Analysis (4 weeks)</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-600 mt-1.5"></div>
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white">Phase 4: Not Started</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Backtesting & Deployment (6 weeks)</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </MainLayout>
  );
}

