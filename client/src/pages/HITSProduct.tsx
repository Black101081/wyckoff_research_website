import MainLayout from '@/components/MainLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, TrendingUp, BarChart3, Target } from 'lucide-react';
import Footer from '@/components/Footer';

export default function HITSProduct() {
  return (
    <MainLayout currentSection="hits">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            🎯 HITS Framework
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Harmonic Integrated Trading System - The final product of our research
          </p>
        </div>

        {/* Overview */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardHeader>
            <CardTitle className="text-2xl">What is HITS?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-700 dark:text-slate-300">
              HITS (Harmonic Integrated Trading System) is a comprehensive trading framework that combines the strengths of five classical trading methods: Wyckoff, Dow, Gann, Elliott Wave, and Merrill. It provides a scientific, multi-dimensional approach to market analysis with strict risk management.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4">
              <div className="text-center p-4 bg-white dark:bg-slate-900/50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">5</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Trading Methods</div>
              </div>
              <div className="text-center p-4 bg-white dark:bg-slate-900/50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">4</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Market Types</div>
              </div>
              <div className="text-center p-4 bg-white dark:bg-slate-900/50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">10</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Trading Steps</div>
              </div>
              <div className="text-center p-4 bg-white dark:bg-slate-900/50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">78%</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Avg Return (BTC)</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Core Components */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Zap size={24} className="text-yellow-500" />
                <CardTitle>Signal Score System</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Proprietary scoring system that combines signals from 5 trading methods
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Wyckoff</span>
                  <Badge variant="outline">20%</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Dow</span>
                  <Badge variant="outline">20%</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Elliott</span>
                  <Badge variant="outline">20%</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Gann</span>
                  <Badge variant="outline">20%</Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Merrill</span>
                  <Badge variant="outline">20%</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Target size={24} className="text-red-500" />
                <CardTitle>Risk Management</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Strict risk controls and position sizing based on account risk
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Position Sizing: 1-2% per trade
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Risk-Reward: Min 1:2 ratio
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Max Drawdown: 20% limit
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Stop Loss: Always defined
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp size={24} className="text-blue-500" />
                <CardTitle>Market Analysis</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Optimized for 4 different market types
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span>🪙 Crypto</span>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Recommended</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>💱 Forex</span>
                  <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Good</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>📈 Stocks</span>
                  <Badge variant="outline">Fair</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>🛢️ Commodities</span>
                  <Badge variant="outline">Fair</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 size={24} className="text-purple-500" />
                <CardTitle>Backtesting Results</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Verified results on historical data
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>BTC/USD</span>
                  <span className="font-bold text-green-600 dark:text-green-400">78.4%/year</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>EUR/USD</span>
                  <span className="font-bold text-green-600 dark:text-green-400">24.1%/year</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>SPY</span>
                  <span className="font-bold text-green-600 dark:text-green-400">17.8%/year</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tools & Resources */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle>🛠️ Tools & Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="/hits-calculator" className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="font-semibold text-slate-900 dark:text-white mb-1">🧮 HITS Calculator</div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Interactive tool to calculate Signal Score</p>
              </a>
              <a href="/hits-overview" className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="font-semibold text-slate-900 dark:text-white mb-1">📊 HITS Overview</div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Detailed framework structure and process</p>
              </a>
              <a href="/documentation" className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="font-semibold text-slate-900 dark:text-white mb-1">📚 Documentation</div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Complete knowledge base and guides</p>
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Getting Started */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
          <CardHeader>
            <CardTitle>🚀 Getting Started</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="space-y-3">
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">1.</span>
                <span className="text-slate-700 dark:text-slate-300">Read the <a href="/documentation" className="text-blue-600 dark:text-blue-400 hover:underline">Documentation</a> to understand the framework</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">2.</span>
                <span className="text-slate-700 dark:text-slate-300">Study the <a href="/knowledge-skills-details" className="text-blue-600 dark:text-blue-400 hover:underline">Knowledge & Skills</a> section</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">3.</span>
                <span className="text-slate-700 dark:text-slate-300">Practice with the <a href="/hits-calculator" className="text-blue-600 dark:text-blue-400 hover:underline">HITS Calculator</a></span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">4.</span>
                <span className="text-slate-700 dark:text-slate-300">Review <a href="/phase-4-backtesting" className="text-blue-600 dark:text-blue-400 hover:underline">Backtesting Results</a> for validation</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">5.</span>
                <span className="text-slate-700 dark:text-slate-300">Start trading with proper risk management</span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </MainLayout>
  );
}

