import MainLayout from '@/components/MainLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BookOpen, CheckSquare, Target, ArrowRight } from 'lucide-react';
import Footer from '@/components/Footer';

export default function NewHome() {
  return (
    <MainLayout currentSection="home">
      <div className="p-6 space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4 py-12">
          <h1 className="text-5xl font-bold text-slate-900 dark:text-white">
            Trading Methods Research
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Comprehensive study of trading methods and development of HITS (Harmonic Integrated Trading System)
          </p>
          <div className="flex gap-4 justify-center pt-4">
            <a href="/documentation" className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center gap-2">
              Start Learning <ArrowRight size={20} />
            </a>
            <a href="/hits" className="px-6 py-3 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors font-semibold">
              View HITS
            </a>
          </div>
        </div>

        {/* 3 Main Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Documentation */}
          <Card className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                  <BookOpen size={24} className="text-blue-600 dark:text-blue-400" />
                </div>
                <CardTitle className="text-xl">📚 Documentation</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-600 dark:text-slate-400">
                Comprehensive knowledge base with scientific organization. Learn about trading methods, framework theory, market analysis, and more.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  7 Main Sections
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  30+ Pages
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  5 Trading Methods
                </div>
              </div>
              <a href="/documentation" className="block mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors text-center font-semibold">
                Explore Documentation →
              </a>
            </CardContent>
          </Card>

          {/* Tasks */}
          <Card className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                  <CheckSquare size={24} className="text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-xl">✅ Tasks</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-600 dark:text-slate-400">
                Project management and progress tracking. Monitor research progress, checklist completion, and development milestones.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  50% Overall Progress
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  4 Categories
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Detailed Checklist
                </div>
              </div>
              <a href="/tasks" className="block mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-green-600 dark:text-green-400 hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors text-center font-semibold">
                View Tasks →
              </a>
            </CardContent>
          </Card>

          {/* HITS */}
          <Card className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                  <Target size={24} className="text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-xl">🎯 HITS</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-600 dark:text-slate-400">
                The final product - Harmonic Integrated Trading System. Framework, calculator, backtesting results, and trading guidelines.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  Signal Score System
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  Interactive Calculator
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                  78% Avg Return (BTC)
                </div>
              </div>
              <a href="/hits" className="block mt-4 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg text-purple-600 dark:text-purple-400 hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors text-center font-semibold">
                Discover HITS →
              </a>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
          <CardHeader>
            <CardTitle className="text-2xl">📊 Project Statistics</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">5</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Trading Methods</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">4</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Market Types</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">30+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Documentation Pages</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">50%</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Progress</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle>🔬 Research Focus</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span className="text-slate-700 dark:text-slate-300">Comprehensive analysis of 5 trading methods</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span className="text-slate-700 dark:text-slate-300">Integration framework with Signal Score</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span className="text-slate-700 dark:text-slate-300">Market analysis for 4 different markets</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-blue-500">✓</span>
                  <span className="text-slate-700 dark:text-slate-300">Backtesting with verified results</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle>🎯 Key Achievements</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-slate-700 dark:text-slate-300">78.4% annual return on BTC/USD</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-slate-700 dark:text-slate-300">24.1% annual return on EUR/USD</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-slate-700 dark:text-slate-300">Interactive HITS Calculator tool</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span>
                  <span className="text-slate-700 dark:text-slate-300">Complete documentation & guidelines</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </MainLayout>
  );
}

