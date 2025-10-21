import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Wyckoff Research</h1>
              <p className="text-slate-600 dark:text-slate-400">Comprehensive Study of Trading Theory & System</p>
            </div>
            <Badge variant="secondary" className="text-sm">v2.0 - Advanced Research</Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Introduction */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Introduction to Wyckoff Method</CardTitle>
              <CardDescription>Understanding the foundational principles of technical analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700 dark:text-slate-300">
                The Wyckoff Method, developed by <strong>Richard D. Wyckoff (1873-1934)</strong>, is a comprehensive trading system designed to understand market structure and predict price trends. Wyckoff is considered one of the five "giants" of technical analysis, alongside Dow, Gann, Elliott, and Merrill.
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                His method focuses on analyzing the relationship between supply and demand through price action and trading volume, helping traders identify low-risk, high-reward trading opportunities. The Wyckoff Method is used not only by individual traders but also by major investment funds, investment banks, and leading financial institutions worldwide.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <Card className="bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">100+ Years</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400">
                    Proven methodology across markets
                  </CardContent>
                </Card>
                <Card className="bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">3 Core Laws</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400">
                    Supply & Demand, Cause & Effect, Effort & Result
                  </CardContent>
                </Card>
                <Card className="bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">4 Market Phases</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-slate-600 dark:text-slate-400">
                    Accumulation, Markup, Distribution, Markdown
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Three Core Laws */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Three Core Laws of Wyckoff</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                id: "law1",
                title: "Law of Supply and Demand",
                description: "When demand exceeds supply, prices rise. When supply exceeds demand, prices fall.",
                details: "This is the core principle for determining future price direction. Traders must observe the imbalance between supply and demand through price action and trading volume.",
                color: "border-blue-500"
              },
              {
                id: "law2",
                title: "Law of Cause and Effect",
                description: "Every major price movement (effect) must have a preparation phase (cause).",
                details: "An accumulation phase (cause) leads to an uptrend (effect), and a distribution phase (cause) leads to a downtrend (effect). The magnitude of the cause determines the magnitude of the effect.",
                color: "border-green-500"
              },
              {
                id: "law3",
                title: "Law of Effort vs. Result",
                description: "Volume (effort) and price movement (result) must be in harmony.",
                details: "If high volume occurs but price doesn't move proportionally, this signals a potential trend change. Divergence between effort and result indicates a shift in market dynamics.",
                color: "border-purple-500"
              }
            ].map((law) => (
              <Card key={law.id} className={`border-l-4 ${law.color}`}>
                <CardHeader>
                  <CardTitle className="text-lg">{law.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">{law.description}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{law.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Market Cycle */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">The Wyckoff Market Cycle</CardTitle>
              <CardDescription>Four phases of market movement controlled by "Composite Man"</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="accumulation" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="accumulation">Accumulation</TabsTrigger>
                  <TabsTrigger value="markup">Markup</TabsTrigger>
                  <TabsTrigger value="distribution">Distribution</TabsTrigger>
                  <TabsTrigger value="markdown">Markdown</TabsTrigger>
                </TabsList>

                <TabsContent value="accumulation" className="space-y-4">
                  <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Phase 1: Accumulation</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                      This phase typically occurs after a long downtrend. Large investors ("Composite Man") begin buying cautiously, absorbing supply from panicked or discouraged sellers. Price tends to move sideways in a trading range.
                    </p>
                    <div className="space-y-2 text-sm">
                      <p><strong>Key Events:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                        <li>Selling Climax (SC) - Peak of selling pressure</li>
                        <li>Automatic Rally (AR) - Price bounces after SC</li>
                        <li>Secondary Test (ST) - Price tests SC level again</li>
                        <li>Spring - Price dips below support, then recovers</li>
                        <li>Sign of Strength (SOS) - Price breaks above resistance</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="markup" className="space-y-4">
                  <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg">
                    <h4 className="font-semibold text-green-900 dark:text-green-300 mb-2">Phase 2: Markup</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                      After sufficient accumulation, when supply is exhausted and demand clearly dominates, price breaks out of the accumulation range and begins a strong uptrend. This is when retail investors begin to participate.
                    </p>
                    <div className="space-y-2 text-sm">
                      <p><strong>Characteristics:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                        <li>Higher highs and higher lows</li>
                        <li>Strong volume on up moves, weak volume on pullbacks</li>
                        <li>Small pullbacks create buying opportunities (throwbacks)</li>
                        <li>Re-accumulation phases may interrupt the uptrend</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="distribution" className="space-y-4">
                  <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-lg">
                    <h4 className="font-semibold text-orange-900 dark:text-orange-300 mb-2">Phase 3: Distribution</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                      This phase typically occurs after a significant uptrend. Large investors begin selling their positions gradually, distributing shares to new buyers. Price moves sideways again in a trading range.
                    </p>
                    <div className="space-y-2 text-sm">
                      <p><strong>Key Events:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                        <li>Buying Climax (BC) - Peak of buying pressure</li>
                        <li>Automatic Reaction (AR) - Price drops after BC</li>
                        <li>Secondary Test (ST) - Price tests BC level again</li>
                        <li>Upthrust (UT) - Price rises above resistance, then falls back</li>
                        <li>Sign of Weakness (SOW) - Price breaks below support</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="markdown" className="space-y-4">
                  <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg">
                    <h4 className="font-semibold text-red-900 dark:text-red-300 mb-2">Phase 4: Markdown</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mb-3">
                      After distribution, when demand is exhausted and supply clearly dominates, price breaks out of the distribution range and begins a strong downtrend. This is when retail investors panic sell.
                    </p>
                    <div className="space-y-2 text-sm">
                      <p><strong>Characteristics:</strong></p>
                      <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                        <li>Lower highs and lower lows</li>
                        <li>Strong volume on down moves, weak volume on bounces</li>
                        <li>Small bounces create shorting opportunities</li>
                        <li>Ends when a broad trading range forms, signaling a new accumulation phase</li>
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>

        {/* Five-Step Approach */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Five-Step Market Approach</CardTitle>
              <CardDescription>Systematic process for applying Wyckoff principles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    step: 1,
                    title: "Determine Market Trend",
                    description: "Analyze the overall market structure and identify which phase of the Wyckoff cycle the market is in. Assess whether supply and demand indicate the market is positioning to move up or down."
                  },
                  {
                    step: 2,
                    title: "Select Suitable Assets",
                    description: "Find assets in accumulation phase (for long trades) or distribution phase (for short trades) with strong signs of 'Smart Money' participation. Choose assets showing greater strength than the market during upswings."
                  },
                  {
                    step: 3,
                    title: "Identify Price Targets",
                    description: "Use Point and Figure Charts to estimate potential price targets based on the 'cause' formed during accumulation or distribution. This helps determine the profit potential of the trade."
                  },
                  {
                    step: 4,
                    title: "Assess Readiness to Move",
                    description: "Analyze price action and volume using VSA (Volume Spread Analysis) to find confirmation signals that the asset is ready to start a new trend. Look for signs like Spring or Upthrust."
                  },
                  {
                    step: 5,
                    title: "Time Your Entry",
                    description: "Execute the trade when the asset breaks out of the trading range or shows strong confirmation signals, with the lowest risk and highest profit potential. Always use stop-losses for risk management."
                  }
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                      {item.step}
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-semibold text-slate-900 dark:text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Volume Spread Analysis */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Volume Spread Analysis (VSA)</CardTitle>
              <CardDescription>Understanding the relationship between price and volume</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-slate-700 dark:text-slate-300">
                  Volume analysis is an integral part of the Wyckoff method. The correlation between price spread (range) and volume provides deep insights into market strength and potential reversal points.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-300 dark:border-slate-700">
                        <th className="text-left py-2 px-3 font-semibold text-slate-900 dark:text-white">Situation</th>
                        <th className="text-left py-2 px-3 font-semibold text-slate-900 dark:text-white">Meaning</th>
                        <th className="text-left py-2 px-3 font-semibold text-slate-900 dark:text-white">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <td className="py-2 px-3 text-slate-700 dark:text-slate-300">Price ↑ + Volume ↑</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Strong uptrend confirmed</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Continue buying</td>
                      </tr>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <td className="py-2 px-3 text-slate-700 dark:text-slate-300">Price ↑ + Volume ↓</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Uptrend weakening</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Prepare to exit</td>
                      </tr>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <td className="py-2 px-3 text-slate-700 dark:text-slate-300">Price ↓ + Volume ↑</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Strong downtrend confirmed</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Continue shorting</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3 text-slate-700 dark:text-slate-300">Price ↓ + Volume ↓</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Downtrend weakening</td>
                        <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Prepare to buy</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Practical Trading Applications */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Practical Trading Applications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-lg">Long Strategy (Buying)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li>Identify accumulation phase with rising volume</li>
                  <li>Wait for Spring (price dips below support)</li>
                  <li>Confirm recovery back into trading range</li>
                  <li>Wait for Sign of Strength (SOS) - breakout above resistance</li>
                  <li>Enter on breakout or Last Point of Support (LPS)</li>
                  <li>Set stop-loss below Spring or support level</li>
                  <li>Use Point & Figure for price targets</li>
                </ol>
              </CardContent>
            </Card>

            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="text-lg">Short Strategy (Shorting)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <ol className="list-decimal list-inside space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li>Identify distribution phase with high volume but no price increase</li>
                  <li>Wait for Upthrust (price rises above resistance)</li>
                  <li>Confirm decline back into trading range</li>
                  <li>Wait for Sign of Weakness (SOW) - breakdown below support</li>
                  <li>Enter on breakdown or Last Point of Supply (LPSY)</li>
                  <li>Set stop-loss above Upthrust or resistance level</li>
                  <li>Use Point & Figure for price targets</li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Crypto Trading Applications */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Wyckoff in Cryptocurrency Trading</CardTitle>
              <CardDescription>Applying the method to Bitcoin, Ethereum, and altcoins</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700 dark:text-slate-300">
                The Wyckoff method has been widely applied in cryptocurrency markets, particularly for Bitcoin and Ethereum. The crypto market exhibits similar cyclical patterns to traditional markets, making Wyckoff principles highly effective.
              </p>
              <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg space-y-3">
                <h4 className="font-semibold text-slate-900 dark:text-white">Why Wyckoff Works in Crypto:</h4>
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li><strong>Cyclical Nature:</strong> Crypto markets follow accumulation, markup, distribution, and markdown phases similar to traditional markets</li>
                  <li><strong>High Trading Volume:</strong> Crypto markets have very high trading volume, making volume analysis effective</li>
                  <li><strong>Clear Accumulation Phases:</strong> Accumulation phases in crypto are often very clear, with easy-to-identify Spring and Upthrust patterns</li>
                  <li><strong>Institutional Participation:</strong> Increasing institutional involvement in crypto markets makes Smart Money patterns more visible</li>
                </ul>
              </div>
              <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg space-y-3">
                <h4 className="font-semibold text-blue-900 dark:text-blue-300">Typical Crypto Cycles:</h4>
                <ul className="list-disc list-inside space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  <li><strong>Accumulation:</strong> 3-6 months after price bottom, with gradually increasing volume</li>
                  <li><strong>Markup:</strong> 6-12 months, with price increasing 5-20x from accumulation level</li>
                  <li><strong>Distribution:</strong> 2-4 months, with high volume but no price increase</li>
                  <li><strong>Markdown:</strong> 6-12 months, with price declining 50-90% from peak</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Wyckoff Rules */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Wyckoff's Key Rules</CardTitle>
              <CardDescription>Fundamental principles for market analysis</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Rule 1: Markets Never Repeat Exactly</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Markets never act exactly as they have before. Instead, trends unfold through similar price patterns with infinite variations in size, detail, and extension. Each iteration differs just enough to surprise market participants.
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Rule 2: Context is Everything</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    The significance of price movements is only clear when compared to past price behavior. The best way to evaluate today's price action is to compare it to what happened yesterday, last week, last month, and last year.
                  </p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Rule 3: Three Types of Trends, Three Timeframes</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    There are three types of trends (up, down, flat) and three timeframes (short-term, intermediate-term, long-term). Trends vary significantly across different timeframes, creating opportunities for multi-timeframe analysis.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Effectiveness and Value */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Why Wyckoff Still Works</CardTitle>
              <CardDescription>Enduring value of a century-old methodology</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-900 dark:text-white">Strengths:</h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Based on fundamental supply & demand principles</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Used by major institutional investors</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Applicable across all markets and timeframes</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Reduces emotional trading decisions</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Provides clear risk management levels</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="font-semibold text-slate-900 dark:text-white">Benefits:</h4>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex gap-2">
                      <span className="text-blue-500">→</span>
                      <span>Understand Smart Money behavior</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-500">→</span>
                      <span>Identify low-risk, high-reward opportunities</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-500">→</span>
                      <span>Trade with the institutional players</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-500">→</span>
                      <span>Improve chart reading skills</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-500">→</span>
                      <span>Achieve consistent trading results</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Conclusion */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">Conclusion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700 dark:text-slate-300">
                The Wyckoff Method provides a powerful and logical framework for understanding market dynamics and making informed trading decisions. By focusing on fundamental principles of supply and demand, cause and effect, and effort versus result, traders can significantly improve their ability to read charts and identify trading opportunities.
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                Although mastering the Wyckoff Method requires patience and practice, the competitive advantage it provides in financial markets is substantial. The combination of Wyckoff principles with other tools such as Volume Profile or technical indicators can further enhance analytical effectiveness.
              </p>
              <p className="text-slate-700 dark:text-slate-300">
                In today's trading world, where millions of traders compete, having a systematic, principle-based trading methodology is crucial. The Wyckoff Method, with over a century of proven success, remains one of the best approaches to achieve this goal.
              </p>
              <div className="mt-6 p-4 bg-white dark:bg-slate-950 rounded-lg border border-slate-200 dark:border-slate-800">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  <strong>Last Updated:</strong> October 21, 2025<br />
                  <strong>Version:</strong> 2.0 - Advanced Research<br />
                  <strong>Author:</strong> Manus AI
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-slate-600 dark:text-slate-400">
            <p>© 2025 Wyckoff Research. All rights reserved.</p>
            <p className="mt-2">This is an educational resource. Always conduct your own research before trading.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

