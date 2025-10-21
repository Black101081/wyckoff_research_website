import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Code, Brain, Target, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function KnowledgeSkillsDetails() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/system-requirements">
              <a className="inline-flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white">
                <ArrowLeft className="w-5 h-5" />
                Quay lại
              </a>
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">🎓 Kiến thức & Kỹ năng Hoàn chỉnh</h1>
              <p className="text-slate-600 dark:text-slate-400">100% - 5 Phương pháp, Kết hợp, Rủi ro, Backtesting & Psychology</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Progress Overview */}
        <Card className="mb-8 border-slate-200 dark:border-slate-800 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-6 h-6" />
              Tiến độ Hoàn thành
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-slate-900 dark:text-white">Tổng thể</span>
                  <span className="text-lg font-bold text-green-600">100%</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-3 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mt-6">
                <div className="p-3 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="text-xs text-slate-600 dark:text-slate-400">5 Phương pháp</p>
                  <p className="text-xl font-bold text-green-600">✅ 100%</p>
                </div>
                <div className="p-3 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="text-xs text-slate-600 dark:text-slate-400">Kết hợp</p>
                  <p className="text-xl font-bold text-green-600">✅ 100%</p>
                </div>
                <div className="p-3 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="text-xs text-slate-600 dark:text-slate-400">Rủi ro</p>
                  <p className="text-xl font-bold text-green-600">✅ 100%</p>
                </div>
                <div className="p-3 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="text-xs text-slate-600 dark:text-slate-400">Backtesting</p>
                  <p className="text-xl font-bold text-green-600">✅ 100%</p>
                </div>
                <div className="p-3 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="text-xs text-slate-600 dark:text-slate-400">Psychology</p>
                  <p className="text-xl font-bold text-green-600">✅ 100%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Content */}
        <Tabs defaultValue="methods" className="mb-8">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="methods" className="text-xs md:text-sm">5 Phương pháp</TabsTrigger>
            <TabsTrigger value="combination" className="text-xs md:text-sm">Kết hợp</TabsTrigger>
            <TabsTrigger value="risk" className="text-xs md:text-sm">Rủi ro</TabsTrigger>
            <TabsTrigger value="backtesting" className="text-xs md:text-sm">Backtesting</TabsTrigger>
            <TabsTrigger value="psychology" className="text-xs md:text-sm">Psychology</TabsTrigger>
          </TabsList>

          {/* 5 Methods Tab */}
          <TabsContent value="methods" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>📊 5 Phương pháp Trading</CardTitle>
                <CardDescription>Hiểu rõ từng phương pháp và cách áp dụng</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Wyckoff */}
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">1. Wyckoff Method - Phân tích Khối lượng</h3>
                  <p className="text-slate-700 dark:text-slate-300 mb-3">
                    Wyckoff phân tích thị trường thông qua khối lượng giao dịch. Ông tin rằng "Smart Money" (các nhà giao dịch lớn) điều khiển thị trường, và khối lượng là chìa khóa để xác định ý định của họ.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg mb-3">
                    <p className="font-semibold text-slate-900 dark:text-white mb-2">3 Quy luật Wyckoff:</p>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <li>• <strong>Supply & Demand:</strong> Giá tăng khi Demand &gt; Supply, giá giảm khi Supply &gt; Demand</li>
                      <li>• <strong>Effort & Result:</strong> Khối lượng (Effort) và biến động giá (Result) phải tương ứng</li>
                      <li>• <strong>Cause & Effect:</strong> Chu kỳ tích lũy (Cause) dẫn đến xu hướng tăng (Effect)</li>
                    </ul>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Ứng dụng:</strong> Xác định điểm vào tốt dựa trên khối lượng, quản lý rủi ro bằng Stop Loss ở các mức hỗ trợ, xác định mục tiêu giá dựa trên độ cao của chu kỳ tích lũy.
                  </p>
                </div>

                {/* Dow */}
                <div className="border-l-4 border-purple-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">2. Dow Theory - Xu hướng & Xác nhận</h3>
                  <p className="text-slate-700 dark:text-slate-300 mb-3">
                    Dow Theory là nền tảng của phân tích kỹ thuật hiện đại. Nó xác định rằng thị trường có 3 xu hướng (chính, phụ, nhỏ) và mỗi sóng có 3 phần (lên, ngang, xuống).
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg mb-3">
                    <p className="font-semibold text-slate-900 dark:text-white mb-2">6 Nguyên tắc Dow:</p>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <li>• Thị trường có 3 xu hướng: Chính (1+ năm), Phụ (3 tuần - 3 tháng), Nhỏ (dưới 3 tuần)</li>
                      <li>• Giá di chuyển theo sóng với 3 phần: Lên, Ngang, Xuống</li>
                      <li>• Khối lượng xác nhận xu hướng (khối lượng cao khi theo xu hướng)</li>
                      <li>• Uptrend: Mỗi đỉnh cao hơn, mỗi đáy cao hơn</li>
                      <li>• Downtrend: Mỗi đỉnh thấp hơn, mỗi đáy thấp hơn</li>
                      <li>• Xu hướng kéo dài cho đến khi có tín hiệu đảo chiều rõ ràng</li>
                    </ul>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Ứng dụng:</strong> Xác định xu hướng bằng cách kiểm tra đỉnh/đáy, mua khi đáy mới cao hơn, bán khi đỉnh mới không cao hơn.
                  </p>
                </div>

                {/* Gann */}
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">3. Gann Theory - Góc & Chu kỳ Thời gian</h3>
                  <p className="text-slate-700 dark:text-slate-300 mb-3">
                    Gann Theory kết hợp góc, chu kỳ thời gian và mức giá. Ông tin rằng thị trường hoạt động theo các góc cân bằng và có chu kỳ lặp lại theo thời gian.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg mb-3">
                    <p className="font-semibold text-slate-900 dark:text-white mb-2">Các Góc Gann quan trọng:</p>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <li>• <strong>1×1 (45°):</strong> Giá tăng 1 đơn vị khi thời gian tăng 1 đơn vị (xu hướng cân bằng)</li>
                      <li>• <strong>2×1 (63.43°):</strong> Giá tăng 2 đơn vị khi thời gian tăng 1 đơn vị (xu hướng mạnh)</li>
                      <li>• <strong>1×2 (26.57°):</strong> Giá tăng 1 đơn vị khi thời gian tăng 2 đơn vị (xu hướng yếu)</li>
                    </ul>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Ứng dụng:</strong> Xác định xu hướng bằng góc, tìm mục tiêu giá bằng Square of Nine, xác định thời gian đảo chiều bằng chu kỳ.
                  </p>
                </div>

                {/* Elliott */}
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">4. Elliott Wave Theory - Sóng & Fibonacci</h3>
                  <p className="text-slate-700 dark:text-slate-300 mb-3">
                    Elliott Wave Theory mô tả thị trường di chuyển theo các sóng có cấu trúc nhất định. Mỗi xu hướng có 5 sóng, mỗi hiệu chỉnh có 3 sóng, và các tỷ lệ Fibonacci xác định mục tiêu giá.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg mb-3">
                    <p className="font-semibold text-slate-900 dark:text-white mb-2">Cấu trúc Sóng Elliott (Uptrend):</p>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <li>• <strong>Sóng 1-5:</strong> Sóng 1 lên, sóng 2 giảm (hiệu chỉnh), sóng 3 lên mạnh, sóng 4 giảm, sóng 5 lên</li>
                      <li>• <strong>Sóng A-C:</strong> Hiệu chỉnh gồm sóng A giảm, sóng B tăng, sóng C giảm</li>
                      <li>• <strong>Tỷ lệ Fibonacci:</strong> Sóng 3/Sóng 1 = 1.618, Sóng 5/Sóng 1 = 1.0 hoặc 1.618</li>
                    </ul>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Ứng dụng:</strong> Đếm sóng để xác định vị trí hiện tại, tính mục tiêu giá bằng Fibonacci, mua ở cuối sóng 2 hoặc 4.
                  </p>
                </div>

                {/* Merrill */}
                <div className="border-l-4 border-red-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">5. Merrill Analysis - Mô hình M & W</h3>
                  <p className="text-slate-700 dark:text-slate-300 mb-3">
                    Merrill Analysis tập trung vào các mô hình giá như M (đỉnh kép), W (đáy kép), Triangle, Flag, v.v. Các mô hình này cho tín hiệu rõ ràng về đảo chiều xu hướng.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg mb-3">
                    <p className="font-semibold text-slate-900 dark:text-white mb-2">Mô hình chính:</p>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                      <li>• <strong>Mô hình M:</strong> Đỉnh kép, sau đó vỡ xuống → Tín hiệu bán</li>
                      <li>• <strong>Mô hình W:</strong> Đáy kép, sau đó vỡ lên → Tín hiệu mua</li>
                      <li>• <strong>Triangle, Flag, Pennant:</strong> Các mô hình tiếp tục xu hướng</li>
                      <li>• <strong>Head & Shoulders:</strong> Mô hình đảo chiều mạnh</li>
                    </ul>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Ứng dụng:</strong> Xác định mô hình trên biểu đồ, vào khi vỡ mô hình, tính mục tiêu bằng chiều cao mô hình.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Combination Tab */}
          <TabsContent value="combination" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>🔗 Kết hợp 5 Phương pháp - Signal Score</CardTitle>
                <CardDescription>Cách tính Signal Score để xác định tín hiệu mạnh</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Công thức Signal Score:</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-mono bg-white dark:bg-slate-900 p-3 rounded mb-3">
                    Signal Score = Wyckoff (0-2) + Dow (0-2) + Gann (0-2) + Elliott (0-2) + Merrill (0-2)
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Phạm vi: 0-10. Tín hiệu mạnh: Score ≥ 6. Tín hiệu rất mạnh: Score ≥ 8.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Phương pháp</th>
                        <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Điểm 0</th>
                        <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Điểm 1</th>
                        <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Điểm 2</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Wyckoff</strong></td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Không có tín hiệu</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Tích lũy/Phân phối</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Spring/Upthrust</td>
                      </tr>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Dow</strong></td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Xu hướng không rõ</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Đỉnh/Đáy mới</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Xác nhận khối lượng</td>
                      </tr>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Gann</strong></td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Giá dưới góc 1×1</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Giá trên góc 1×1</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Vỡ lên từ góc 1×1</td>
                      </tr>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Elliott</strong></td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Không đếm được sóng</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Sóng 2 hoặc 4</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Sóng 3 hoặc 5</td>
                      </tr>
                      <tr>
                        <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Merrill</strong></td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Không có mô hình</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Mô hình hình thành</td>
                        <td className="p-2 text-slate-600 dark:text-slate-400">Mô hình hoàn thành</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Ví dụ tính Signal Score:</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                    Phân tích BTC/USD: Spring vừa xảy ra (Wyckoff: 2) + Đáy mới cao hơn (Dow: 2) + Vỡ lên góc 1×1 (Gann: 2) + Sóng 3 (Elliott: 2) + Mô hình W hoàn thành (Merrill: 2)
                  </p>
                  <p className="text-sm font-semibold text-green-600">Signal Score = 2+2+2+2+2 = 10 (Tín hiệu rất mạnh)</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Risk Management Tab */}
          <TabsContent value="risk" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>⚠️ Quản lý Rủi ro</CardTitle>
                <CardDescription>Position Sizing, Stop Loss, Take Profit</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-lg border border-orange-200 dark:border-orange-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Position Sizing - Kelly Criterion:</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 font-mono bg-white dark:bg-slate-900 p-3 rounded mb-3">
                    Position Size = (Win Rate × Avg Win - Loss Rate × Avg Loss) / Avg Win
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                    <strong>Ví dụ:</strong> Win Rate 55%, Loss Rate 45%, Avg Win 2%, Avg Loss 1%
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Position Size = (0.55 × 2 - 0.45 × 1) / 2 = 32.5%
                  </p>
                </div>

                <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg border border-red-200 dark:border-red-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Quy tắc an toàn:</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• Không giao dịch quá 2% vốn trên mỗi giao dịch</li>
                    <li>• Signal Score &lt; 6 → Position Size 1%</li>
                    <li>• Signal Score 6-7 → Position Size 1.5%</li>
                    <li>• Signal Score ≥ 8 → Position Size 2%</li>
                  </ul>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Stop Loss & Take Profit:</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• <strong>Stop Loss:</strong> Đặt ở mức hỗ trợ gần nhất hoặc cách Entry 1-2%</li>
                    <li>• <strong>Take Profit 1:</strong> Mục tiêu gần (50% vị trí)</li>
                    <li>• <strong>Take Profit 2:</strong> Mục tiêu Fibonacci (50% vị trí còn lại)</li>
                    <li>• <strong>Risk-Reward Ratio:</strong> Tối thiểu 1:2 (rủi ro 1%, lợi nhuận 2%)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Backtesting Tab */}
          <TabsContent value="backtesting" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>🔬 Backtesting & Optimization</CardTitle>
                <CardDescription>Kiểm tra chiến lược trên dữ liệu lịch sử</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">4 Bước Backtesting:</p>
                  <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>1. <strong>Chuẩn bị Dữ liệu:</strong> OHLCV, 1-2 năm, từ TradingView/Binance API</li>
                    <li>2. <strong>Xây dựng Tín hiệu:</strong> Lập trình các chỉ báo, tính Signal Score</li>
                    <li>3. <strong>Chạy Backtesting:</strong> Mô phỏng giao dịch, ghi lại kết quả</li>
                    <li>4. <strong>Phân tích Kết quả:</strong> Kiểm tra metrics (Return, Win Rate, Sharpe Ratio)</li>
                  </ol>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">Metrics Quan trọng:</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• <strong>Total Return:</strong> &gt; 20%/năm</li>
                    <li>• <strong>Win Rate:</strong> &gt; 55%</li>
                    <li>• <strong>Profit Factor:</strong> &gt; 1.5 (Lợi nhuận / Lỗ)</li>
                    <li>• <strong>Max Drawdown:</strong> &lt; 20% (Sụt giảm tối đa)</li>
                    <li>• <strong>Sharpe Ratio:</strong> &gt; 1.0 (Rủi ro điều chỉnh)</li>
                  </ul>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-950/30 p-4 rounded-lg border border-yellow-200 dark:border-yellow-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">⚠️ Cảnh báo Overfitting:</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• <strong>Hiệu suất backtesting &gt; 100%/năm</strong> → Quá tốt để là thật</li>
                    <li>• <strong>Hiệu suất paper trading &lt;&lt; backtesting</strong> → Overfitting</li>
                    <li>• <strong>Quá nhiều tham số (&gt; 10)</strong> → Overfitting</li>
                  </ul>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-3">
                    <strong>Giải pháp:</strong> Out-of-Sample Testing (70% training, 30% testing), Walk-Forward Analysis, giảm số tham số, tăng khoảng dữ liệu.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Psychology Tab */}
          <TabsContent value="psychology" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>🧠 Trading Psychology</CardTitle>
                <CardDescription>Quản lý cảm xúc và tâm lý giao dịch</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg border border-red-200 dark:border-red-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">1. Sợ hãi (Fear):</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                    Khi xảy ra: Thị trường giảm, bạn đang thua lỗ. Hậu quả: Thoát sớm, bỏ lỡ cơ hội.
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Giải pháp:</strong> Tuân thủ quy trình, sử dụng Stop Loss, giao dịch vốn nhỏ.
                  </p>
                </div>

                <div className="bg-yellow-50 dark:bg-yellow-950/30 p-4 rounded-lg border border-yellow-200 dark:border-yellow-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">2. Tham lam (Greed):</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                    Khi xảy ra: Thị trường tăng, bạn kiếm lợi nhuận. Hậu quả: Giữ quá lâu, tăng vị trí quá lớn.
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Giải pháp:</strong> Đặt Take Profit cố định, tuân thủ Position Sizing.
                  </p>
                </div>

                <div className="bg-orange-50 dark:bg-orange-950/30 p-4 rounded-lg border border-orange-200 dark:border-orange-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">3. Hy vọng (Hope):</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                    Khi xảy ra: Bạn đang thua lỗ, hy vọng thị trường quay lại. Hậu quả: Không cắt lỗ kịp.
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Giải pháp:</strong> Tuân thủ Stop Loss, chấp nhận lỗ.
                  </p>
                </div>

                <div className="bg-purple-50 dark:bg-purple-950/30 p-4 rounded-lg border border-purple-200 dark:border-purple-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">4 Kỹ năng Quản lý Tâm lý:</p>
                  <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                    <li>• <strong>Kỷ luật:</strong> Tuân thủ quy trình mỗi ngày, không giao dịch cảm xúc</li>
                    <li>• <strong>Kiên nhẫn:</strong> Chờ tín hiệu mạnh, không giao dịch vội vàng</li>
                    <li>• <strong>Kiên trì:</strong> Tiếp tục giao dịch theo quy trình, không thay đổi sau 1-2 lỗ</li>
                    <li>• <strong>Tự kiểm soát:</strong> Kiểm soát cảm xúc, ngừng giao dịch khi tâm trạng xấu</li>
                  </ul>
                </div>

                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-900">
                  <p className="font-semibold text-slate-900 dark:text-white mb-2">10 Quy tắc Tâm lý Giao dịch:</p>
                  <ol className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
                    <li>1. Tuân thủ Quy trình - Không giao dịch cảm xúc</li>
                    <li>2. Chấp nhận Lỗ - Lỗ là một phần của giao dịch</li>
                    <li>3. Không Tham lam - Lợi nhuận nhỏ nhưng ổn định tốt hơn</li>
                    <li>4. Kiên nhẫn - Chờ tín hiệu mạnh</li>
                    <li>5. Kiên trì - Tiếp tục giao dịch theo quy trình</li>
                    <li>6. Tự kiểm soát - Kiểm soát cảm xúc</li>
                    <li>7. Ghi chép - Ghi lại tất cả giao dịch để học hỏi</li>
                    <li>8. Nghỉ ngơi - Không giao dịch khi tâm trạng xấu</li>
                    <li>9. Học hỏi - Học từ mỗi giao dịch, cải thiện quy trình</li>
                    <li>10. Yêu thích Giao dịch - Nếu bạn không yêu thích, bạn sẽ bỏ cuộc</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Summary Table */}
        <Card className="border-slate-200 dark:border-slate-800 mb-8">
          <CardHeader>
            <CardTitle>📋 Tóm tắt Kiến thức & Kỹ năng Hoàn chỉnh</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">#</th>
                    <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Kiến thức</th>
                    <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Mô tả</th>
                    <th className="text-center p-2 font-semibold text-slate-900 dark:text-white">Hoàn thành</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2 text-slate-600 dark:text-slate-400">1</td>
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>5 Phương pháp Trading</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Wyckoff, Dow, Gann, Elliott, Merrill</td>
                    <td className="p-2 text-center"><CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2 text-slate-600 dark:text-slate-400">2</td>
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Kết hợp Phương pháp</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Signal Score, Framework Tổng hợp</td>
                    <td className="p-2 text-center"><CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2 text-slate-600 dark:text-slate-400">3</td>
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Quản lý Rủi ro</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Position Sizing, Stop Loss, Take Profit</td>
                    <td className="p-2 text-center"><CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <td className="p-2 text-slate-600 dark:text-slate-400">4</td>
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Backtesting & Optimization</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Kiểm tra chiến lược, tối ưu hóa tham số</td>
                    <td className="p-2 text-center"><CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                  <tr>
                    <td className="p-2 text-slate-600 dark:text-slate-400">5</td>
                    <td className="p-2 text-slate-700 dark:text-slate-300"><strong>Tâm lý Giao dịch</strong></td>
                    <td className="p-2 text-slate-600 dark:text-slate-400">Cảm xúc, Sai lầm, Kỹ năng, Quy tắc</td>
                    <td className="p-2 text-center"><CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" /></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-900">
              <p className="text-center font-semibold text-green-700 dark:text-green-400">
                ✅ Tổng Hoàn thành: 100% - Tất cả Kiến thức & Kỹ năng đã hoàn thiện!
              </p>
            </div>
          </CardContent>
        </Card>

        {/* GitBook Link */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-6 h-6" />
              📖 GitBook Documentation
            </CardTitle>
            <CardDescription>Đọc tài liệu chi tiết đầy đủ</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 dark:text-slate-300 mb-4">
              Tất cả nội dung Kiến thức & Kỹ năng đã được cập nhật vào GitBook Documentation. Bạn có thể đọc tài liệu chi tiết đầy đủ với các ví dụ cụ thể, công thức, và hướng dẫn thực tế.
            </p>
            <Link href="/gitbook-documentation">
              <a className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow">
                <BookOpen className="w-5 h-5" />
                Xem GitBook Documentation
              </a>
            </Link>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

