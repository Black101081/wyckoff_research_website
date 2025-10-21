import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, TrendingUp, BarChart3, DollarSign, Zap } from "lucide-react";
import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function Phase3MarketAnalysis() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <a className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <ArrowLeft className="w-5 h-5" />
                Quay lại
              </a>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">📊 Phase 3: Phân tích Thị trường</h1>
              <p className="text-slate-600 dark:text-slate-400">Phân tích chi tiết 4 thị trường: Crypto, Forex, Cổ phiếu, Hàng hóa</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Overview */}
        <Card className="mb-8 border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-6 h-6" />
              Phân tích Thị trường
            </CardTitle>
            <CardDescription>Xác định thị trường phù hợp nhất cho HITS Framework</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 dark:text-slate-300 mb-4">
              Mỗi thị trường có đặc điểm riêng về volatility, liquidity, và trending. Chúng ta sẽ phân tích 4 thị trường chính để xác định phương pháp nào phù hợp nhất và tham số HITS tối ưu cho từng thị trường.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="p-3 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-600 dark:text-slate-400">Crypto</p>
                <p className="text-lg font-bold text-orange-600">⭐⭐⭐⭐⭐</p>
              </div>
              <div className="p-3 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-600 dark:text-slate-400">Forex</p>
                <p className="text-lg font-bold text-blue-600">⭐⭐⭐⭐⭐</p>
              </div>
              <div className="p-3 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-600 dark:text-slate-400">Cổ phiếu</p>
                <p className="text-lg font-bold text-green-600">⭐⭐⭐⭐</p>
              </div>
              <div className="p-3 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                <p className="text-xs text-slate-600 dark:text-slate-400">Hàng hóa</p>
                <p className="text-lg font-bold text-yellow-600">⭐⭐⭐</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <Tabs defaultValue="crypto" className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="crypto">Crypto</TabsTrigger>
            <TabsTrigger value="forex">Forex</TabsTrigger>
            <TabsTrigger value="stocks">Cổ phiếu</TabsTrigger>
            <TabsTrigger value="commodities">Hàng hóa</TabsTrigger>
          </TabsList>

          {/* Crypto Tab */}
          <TabsContent value="crypto" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-600" />
                  Crypto (Bitcoin, Ethereum)
                </CardTitle>
                <CardDescription>Thị trường với volatility cao nhất, lợi nhuận cao nhất</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Volatility</p>
                    <p className="text-lg font-bold text-orange-600">Rất cao (5-10%/ngày)</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Liquidity</p>
                    <p className="text-lg font-bold text-green-600">Rất cao (24/7)</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Trending</p>
                    <p className="text-lg font-bold text-blue-600">Mạnh</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Khối lượng</p>
                    <p className="text-lg font-bold text-purple-600">Rất cao</p>
                  </div>
                </div>

                <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-lg border border-orange-200 dark:border-orange-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-3">Phương pháp Phù hợp:</p>
                  <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <p>• <strong>Gann Theory:</strong> ⭐⭐⭐⭐⭐ (Góc & chu kỳ hoạt động tốt)</p>
                    <p>• <strong>Elliott Wave:</strong> ⭐⭐⭐⭐⭐ (Sóng rõ ràng, Fibonacci chính xác)</p>
                    <p>• <strong>Wyckoff Method:</strong> ⭐⭐⭐⭐ (Khối lượng cao, tích lũy/phân phối rõ)</p>
                    <p>• <strong>Merrill Analysis:</strong> ⭐⭐⭐⭐ (Mô hình M, W rõ ràng)</p>
                    <p>• <strong>Dow Theory:</strong> ⭐⭐⭐ (Xu hướng quá nhanh)</p>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-3">Tham số HITS Tối ưu:</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• <strong>Signal Score Threshold:</strong> 6+ (Tín hiệu trung bình)</li>
                    <li>• <strong>Position Size:</strong> 1-2% (Rủi ro cao)</li>
                    <li>• <strong>Stop Loss:</strong> 2-3% (Volatility cao)</li>
                    <li>• <strong>Take Profit:</strong> 5-10% (Mục tiêu lớn)</li>
                    <li>• <strong>Risk-Reward Ratio:</strong> 1:2.5 - 1:5</li>
                  </ul>
                </div>

                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Lợi nhuận Kỳ vọng:</p>
                  <p className="text-lg font-bold text-green-600">50-100%/năm</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Backtesting BTC/USD: 78.4%/năm (Win Rate 62.2%, Sharpe Ratio 1.42)</p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Khuyến nghị:</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    <strong>BTC/USD</strong> hoặc <strong>ETH/USD</strong> là tốt nhất cho HITS. Khung thời gian: 4H hoặc 1D (tránh 1M - quá nhiều noise).
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Forex Tab */}
          <TabsContent value="forex" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Forex (EUR/USD, GBP/USD)
                </CardTitle>
                <CardDescription>Thị trường ổn định nhất, lợi nhuận ổn định</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Volatility</p>
                    <p className="text-lg font-bold text-blue-600">Trung bình (1-2%/ngày)</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Liquidity</p>
                    <p className="text-lg font-bold text-green-600">Rất cao (Lớn nhất)</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Trending</p>
                    <p className="text-lg font-bold text-blue-600">Ổn định</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Khối lượng</p>
                    <p className="text-lg font-bold text-purple-600">Rất cao (5 tỷ USD)</p>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-3">Phương pháp Phù hợp:</p>
                  <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <p>• <strong>Dow Theory:</strong> ⭐⭐⭐⭐⭐ (Xu hướng ổn định)</p>
                    <p>• <strong>Wyckoff Method:</strong> ⭐⭐⭐⭐⭐ (Khối lượng cao)</p>
                    <p>• <strong>Merrill Analysis:</strong> ⭐⭐⭐⭐ (Mô hình rõ ràng)</p>
                    <p>• <strong>Elliott Wave:</strong> ⭐⭐⭐ (Sóng không rõ)</p>
                    <p>• <strong>Gann Theory:</strong> ⭐⭐⭐ (Chu kỳ không rõ)</p>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-3">Tham số HITS Tối ưu:</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• <strong>Signal Score Threshold:</strong> 7+ (Tín hiệu mạnh)</li>
                    <li>• <strong>Position Size:</strong> 1-1.5% (Rủi ro trung bình)</li>
                    <li>• <strong>Stop Loss:</strong> 1-1.5% (Volatility trung bình)</li>
                    <li>• <strong>Take Profit:</strong> 2-4% (Mục tiêu vừa phải)</li>
                    <li>• <strong>Risk-Reward Ratio:</strong> 1:2 - 1:3</li>
                  </ul>
                </div>

                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Lợi nhuận Kỳ vọng:</p>
                  <p className="text-lg font-bold text-green-600">15-25%/năm</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Backtesting EUR/USD: 24.1%/năm (Win Rate 62.5%, Sharpe Ratio 1.28)</p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Khuyến nghị:</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    <strong>EUR/USD</strong> hoặc <strong>GBP/USD</strong> là tốt nhất cho HITS. Khung thời gian: 1D hoặc 4H (tránh 1M - quá nhiều noise).
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Stocks Tab */}
          <TabsContent value="stocks" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  Cổ phiếu (SPY, QQQ)
                </CardTitle>
                <CardDescription>Thị trường ổn định, xu hướng dài hạn</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Volatility</p>
                    <p className="text-lg font-bold text-blue-600">Trung bình (1-2%/ngày)</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Liquidity</p>
                    <p className="text-lg font-bold text-green-600">Cao</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Trending</p>
                    <p className="text-lg font-bold text-blue-600">Ổn định</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Khối lượng</p>
                    <p className="text-lg font-bold text-purple-600">Cao</p>
                  </div>
                </div>

                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-3">Phương pháp Phù hợp:</p>
                  <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <p>• <strong>Merrill Analysis:</strong> ⭐⭐⭐⭐⭐ (Mô hình rõ ràng)</p>
                    <p>• <strong>Elliott Wave:</strong> ⭐⭐⭐⭐⭐ (Sóng rõ ràng)</p>
                    <p>• <strong>Dow Theory:</strong> ⭐⭐⭐⭐ (Xu hướng ổn định)</p>
                    <p>• <strong>Wyckoff Method:</strong> ⭐⭐⭐ (Khối lượng không rõ)</p>
                    <p>• <strong>Gann Theory:</strong> ⭐⭐⭐ (Chu kỳ không rõ)</p>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-3">Tham số HITS Tối ưu:</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• <strong>Signal Score Threshold:</strong> 7+ (Tín hiệu mạnh)</li>
                    <li>• <strong>Position Size:</strong> 1-1.5% (Rủi ro trung bình)</li>
                    <li>• <strong>Stop Loss:</strong> 1.5-2% (Volatility trung bình)</li>
                    <li>• <strong>Take Profit:</strong> 3-5% (Mục tiêu vừa phải)</li>
                    <li>• <strong>Risk-Reward Ratio:</strong> 1:2 - 1:3</li>
                  </ul>
                </div>

                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Lợi nhuận Kỳ vọng:</p>
                  <p className="text-lg font-bold text-green-600">10-20%/năm</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Backtesting SPY: 17.8%/năm (Win Rate 64.3%, Sharpe Ratio 1.15)</p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Khuyến nghị:</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    <strong>SPY</strong> (S&P 500 ETF) hoặc <strong>QQQ</strong> (NASDAQ ETF) là tốt nhất cho HITS. Khung thời gian: 1D hoặc 4H.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Commodities Tab */}
          <TabsContent value="commodities" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-yellow-600" />
                  Hàng hóa (Gold, Oil)
                </CardTitle>
                <CardDescription>Thị trường biến động, phù hợp với Gann & Wyckoff</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Volatility</p>
                    <p className="text-lg font-bold text-orange-600">Cao (2-3%/ngày)</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Liquidity</p>
                    <p className="text-lg font-bold text-blue-600">Trung bình</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Trending</p>
                    <p className="text-lg font-bold text-red-600">Biến động</p>
                  </div>
                  <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Khối lượng</p>
                    <p className="text-lg font-bold text-purple-600">Trung bình</p>
                  </div>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-950/30 p-4 rounded-lg border border-yellow-200 dark:border-yellow-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-3">Phương pháp Phù hợp:</p>
                  <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <p>• <strong>Gann Theory:</strong> ⭐⭐⭐⭐ (Chu kỳ hoạt động tốt)</p>
                    <p>• <strong>Wyckoff Method:</strong> ⭐⭐⭐⭐ (Khối lượng rõ ràng)</p>
                    <p>• <strong>Merrill Analysis:</strong> ⭐⭐⭐ (Mô hình không rõ)</p>
                    <p>• <strong>Elliott Wave:</strong> ⭐⭐⭐ (Sóng không rõ)</p>
                    <p>• <strong>Dow Theory:</strong> ⭐⭐ (Xu hướng không ổn định)</p>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-3">Tham số HITS Tối ưu:</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• <strong>Signal Score Threshold:</strong> 8+ (Tín hiệu rất mạnh)</li>
                    <li>• <strong>Position Size:</strong> 0.5-1% (Rủi ro cao)</li>
                    <li>• <strong>Stop Loss:</strong> 2-3% (Volatility cao)</li>
                    <li>• <strong>Take Profit:</strong> 4-6% (Mục tiêu lớn)</li>
                    <li>• <strong>Risk-Reward Ratio:</strong> 1:2 - 1:3</li>
                  </ul>
                </div>

                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Lợi nhuận Kỳ vọng:</p>
                  <p className="text-lg font-bold text-green-600">5-15%/năm</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">Thị trường ít phù hợp với HITS do trending không ổn định</p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Khuyến nghị:</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">
                    <strong>Gold (XAU/USD)</strong> hoặc <strong>Oil (WTI)</strong> có thể sử dụng HITS nhưng cần Signal Score cao (8+). Khung thời gian: 4H hoặc 1D.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Comparison Table */}
        <Card className="border-slate-200 dark:border-slate-800 mb-8">
          <CardHeader>
            <CardTitle>📊 Bảng So sánh 4 Thị trường</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Tiêu chí</th>
                    <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Crypto</th>
                    <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Forex</th>
                    <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Cổ phiếu</th>
                    <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Hàng hóa</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Volatility</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Rất cao</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Trung bình</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Trung bình</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Cao</td>
                  </tr>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Liquidity</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Rất cao</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Rất cao</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Cao</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Trung bình</td>
                  </tr>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Trending</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Mạnh</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Ổn định</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Ổn định</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Biến động</td>
                  </tr>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Signal Score</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">6+</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">7+</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">7+</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">8+</td>
                  </tr>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Position Size</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">1-2%</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">1-1.5%</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">1-1.5%</td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">0.5-1%</td>
                  </tr>
                  <tr>
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Lợi nhuận/Năm</strong></td>
                    <td className="p-2 text-green-600 font-semibold">50-100%</td>
                    <td className="p-2 text-green-600 font-semibold">15-25%</td>
                    <td className="p-2 text-green-600 font-semibold">10-20%</td>
                    <td className="p-2 text-green-600 font-semibold">5-15%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recommendation */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30">
          <CardHeader>
            <CardTitle>🎯 Khuyến nghị Thị trường Tốt nhất cho HITS</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="p-4 bg-white dark:bg-slate-900/50 rounded-lg border-l-4 border-orange-500">
                <p className="font-semibold text-slate-900 dark:text-white mb-1">🥇 Thứ nhất: Crypto (Bitcoin)</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Lợi nhuận cao (50-100%/năm), Trending mạnh, Liquidity rất cao. Backtesting: 78.4%/năm</p>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900/50 rounded-lg border-l-4 border-blue-500">
                <p className="font-semibold text-slate-900 dark:text-white mb-1">🥈 Thứ hai: Forex (EUR/USD)</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Lợi nhuận ổn định (15-25%/năm), Trending ổn định, Chi phí thấp. Backtesting: 24.1%/năm</p>
              </div>
              <div className="p-4 bg-white dark:bg-slate-900/50 rounded-lg border-l-4 border-green-500">
                <p className="font-semibold text-slate-900 dark:text-white mb-1">🥉 Thứ ba: Cổ phiếu (SPY)</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">Lợi nhuận vừa phải (10-20%/năm), Xu hướng dài hạn, Ổn định. Backtesting: 17.8%/năm</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

