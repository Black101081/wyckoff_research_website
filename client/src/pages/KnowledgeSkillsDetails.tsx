import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Code, Brain, Target } from "lucide-react";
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
              <p className="text-slate-600 dark:text-slate-400">Từ 50% lên 100% - Backtesting, Optimization & Trading Psychology</p>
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
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="p-4 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Backtesting & Optimization</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">✅ 100%</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Trading Psychology</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">✅ 100%</p>
                </div>
                <div className="p-4 bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                  <p className="text-sm text-slate-600 dark:text-slate-400">Tổng Kiến thức & Kỹ năng</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">✅ 100%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs for Content */}
        <Tabs defaultValue="backtesting" className="mb-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="backtesting" className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              Backtesting
            </TabsTrigger>
            <TabsTrigger value="psychology" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              Psychology
            </TabsTrigger>
            <TabsTrigger value="summary" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Tóm tắt
            </TabsTrigger>
          </TabsList>

          {/* Backtesting Tab */}
          <TabsContent value="backtesting" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>🔬 Backtesting & Optimization</CardTitle>
                <CardDescription>Kiểm tra chiến lược trên dữ liệu lịch sử và tối ưu hóa tham số</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Backtesting là gì?</h4>
                  <p className="text-slate-700 dark:text-slate-300 text-sm">
                    Backtesting là quá trình kiểm tra một chiến lược trading trên dữ liệu lịch sử để đánh giá hiệu suất của nó. Thay vì giao dịch thực với tiền thật, bạn mô phỏng giao dịch trên dữ liệu quá khứ để xem chiến lược sẽ hoạt động như thế nào.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Tại sao Backtesting quan trọng?</h4>
                  <ul className="space-y-2">
                    {[
                      "Kiểm tra hiệu suất: Xem chiến lược kiếm được bao nhiêu lợi nhuận",
                      "Đánh giá rủi ro: Xem chiến lược có thể mất bao nhiêu trong trường hợp xấu nhất",
                      "Tối ưu hóa tham số: Tìm các tham số tốt nhất cho chiến lược",
                      "Tăng tự tin: Biết chiến lược đã được kiểm tra trước khi giao dịch thực",
                      "Tiết kiệm tiền: Phát hiện các chiến lược kém trước khi mất tiền thật"
                    ].map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-slate-700 dark:text-slate-300">
                        <span className="text-green-600 font-bold">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-lg border border-amber-200 dark:border-amber-800">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">⚠️ Cảnh báo: Overfitting</h4>
                  <p className="text-slate-700 dark:text-slate-300 text-sm">
                    Overfitting xảy ra khi bạn tối ưu hóa chiến lược quá nhiều cho dữ liệu lịch sử, khiến nó hoạt động tốt trên dữ liệu quá khứ nhưng kém trên dữ liệu mới. Cách tránh: Out-of-Sample Testing, Walk-Forward Analysis, giảm số tham số, tăng khoảng dữ liệu.
                  </p>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Quy trình Backtesting 4 Bước</h4>
                  <div className="space-y-3">
                    {[
                      { step: 1, title: "Chuẩn bị Dữ liệu", desc: "OHLCV Data, Tick Data, Economic Data từ TradingView, Yahoo Finance, Binance API" },
                      { step: 2, title: "Xây dựng Hệ thống Tín hiệu", desc: "Lập trình các chỉ báo, tính Signal Score, xác định Entry & Exit Points" },
                      { step: 3, title: "Chạy Backtesting", desc: "Sử dụng Backtrader, VectorBT, MetaTrader, TradingView Pine Script" },
                      { step: 4, title: "Phân tích Kết quả", desc: "Tính Win Rate, Profit Factor, Max Drawdown, Sharpe Ratio" }
                    ].map((item) => (
                      <div key={item.step} className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                        <p className="font-semibold text-slate-900 dark:text-white">Bước {item.step}: {item.title}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Metrics Quan trọng</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Metric</th>
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Mục tiêu</th>
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Giải thích</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { metric: "Total Return", target: "> 20%/năm", desc: "Lợi nhuận tổng cộng" },
                          { metric: "Win Rate", target: "> 55%", desc: "Tỷ lệ giao dịch thắng" },
                          { metric: "Profit Factor", target: "> 1.5", desc: "Tỷ lệ lợi nhuận/lỗ" },
                          { metric: "Max Drawdown", target: "< 20%", desc: "Rủi ro tối đa" },
                          { metric: "Sharpe Ratio", target: "> 1.0", desc: "Rủi ro điều chỉnh" }
                        ].map((item, idx) => (
                          <tr key={idx} className="border-b border-slate-200 dark:border-slate-800">
                            <td className="p-2 text-slate-900 dark:text-white">{item.metric}</td>
                            <td className="p-2 font-semibold text-green-600">{item.target}</td>
                            <td className="p-2 text-slate-600 dark:text-slate-400">{item.desc}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Psychology Tab */}
          <TabsContent value="psychology" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>🧠 Trading Psychology</CardTitle>
                <CardDescription>Quản lý cảm xúc và tâm lý trong giao dịch</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-red-50 dark:bg-red-950/30 p-4 rounded-lg border border-red-200 dark:border-red-800">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">📊 Thống kê quan trọng</h4>
                  <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
                    <li>• 90% các nhà giao dịch mới mất tiền trong năm đầu tiên</li>
                    <li>• Chỉ 10% các nhà giao dịch kiếm được lợi nhuận ổn định</li>
                    <li>• Tâm lý là nguyên nhân chính (70%) dẫn đến thất bại</li>
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">4 Cảm xúc Chính trong Giao dịch</h4>
                  <div className="space-y-3">
                    {[
                      { emotion: "Sợ hãi (Fear)", when: "Thị trường giảm, bạn đang thua", consequence: "Thoát sớm, bỏ lỡ cơ hội", solution: "Tuân thủ quy trình, sử dụng Stop Loss" },
                      { emotion: "Tham lam (Greed)", when: "Thị trường tăng, bạn kiếm lợi nhuận", consequence: "Giữ quá lâu, tăng vị trí quá lớn", solution: "Đặt Take Profit cố định, tuân thủ Position Sizing" },
                      { emotion: "Hy vọng (Hope)", when: "Bạn đang thua lỗ", consequence: "Không cắt lỗ kịp, lỗ lớn hơn", solution: "Tuân thủ Stop Loss, chấp nhận lỗ" },
                      { emotion: "Hối hận (Regret)", when: "Bỏ lỡ giao dịch lợi nhuận", consequence: "Giao dịch vội vàng, tâm lý xấu", solution: "Chấp nhận không thể kiếm tất cả, tập trung vào quy trình" }
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800">
                        <p className="font-semibold text-slate-900 dark:text-white">{item.emotion}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1"><strong>Khi:</strong> {item.when}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400"><strong>Hậu quả:</strong> {item.consequence}</p>
                        <p className="text-sm text-green-600 dark:text-green-400"><strong>Giải pháp:</strong> {item.solution}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">4 Kỹ năng Quản lý Tâm lý</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      { skill: "Kỷ luật", desc: "Tuân thủ quy trình giao dịch, bất kể cảm xúc" },
                      { skill: "Kiên nhẫn", desc: "Chờ đợi tín hiệu mạnh, không giao dịch vội vàng" },
                      { skill: "Kiên trì", desc: "Tiếp tục giao dịch theo quy trình, bất kể kết quả ngắn hạn" },
                      { skill: "Tự kiểm soát", desc: "Kiểm soát cảm xúc, không để cảm xúc kiểm soát bạn" }
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-200 dark:border-purple-800">
                        <p className="font-semibold text-slate-900 dark:text-white">{item.skill}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">✅ 10 Quy tắc Tâm lý Giao dịch</h4>
                  <ol className="space-y-1 text-sm text-slate-700 dark:text-slate-300 list-decimal list-inside">
                    <li>Tuân thủ Quy trình - Không giao dịch cảm xúc</li>
                    <li>Chấp nhận Lỗ - Lỗ là một phần của giao dịch</li>
                    <li>Không Tham lam - Lợi nhuận nhỏ nhưng ổn định tốt hơn</li>
                    <li>Kiên nhẫn - Chờ tín hiệu mạnh</li>
                    <li>Kiên trì - Tiếp tục giao dịch theo quy trình</li>
                    <li>Tự kiểm soát - Kiểm soát cảm xúc</li>
                    <li>Ghi chép - Ghi lại tất cả giao dịch để học hỏi</li>
                    <li>Nghỉ ngơi - Không giao dịch khi tâm trạng xấu</li>
                    <li>Học hỏi - Học từ mỗi giao dịch</li>
                    <li>Yêu thích Giao dịch - Nếu bạn không yêu thích, bạn sẽ bỏ cuộc</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Summary Tab */}
          <TabsContent value="summary" className="space-y-4 mt-6">
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>📋 Tóm tắt Kiến thức & Kỹ năng Hoàn chỉnh</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Kiến thức (Knowledge)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">#</th>
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Kiến thức</th>
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Mô tả</th>
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Mức độ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { num: 1, name: "5 Phương pháp Trading", desc: "Wyckoff, Dow, Gann, Elliott, Merrill", level: "✅ 100%" },
                          { num: 2, name: "Kết hợp Phương pháp", desc: "Signal Score, Framework Tổng hợp", level: "✅ 100%" },
                          { num: 3, name: "Quản lý Rủi ro", desc: "Position Sizing, Stop Loss, Take Profit", level: "✅ 100%" },
                          { num: 4, name: "Backtesting & Optimization", desc: "Kiểm tra chiến lược, tối ưu hóa tham số", level: "✅ 100%" },
                          { num: 5, name: "Tâm lý Giao dịch", desc: "Cảm xúc, Sai lầm, Kỹ năng", level: "✅ 100%" }
                        ].map((item) => (
                          <tr key={item.num} className="border-b border-slate-200 dark:border-slate-800">
                            <td className="p-2 font-semibold text-slate-900 dark:text-white">{item.num}</td>
                            <td className="p-2 text-slate-900 dark:text-white">{item.name}</td>
                            <td className="p-2 text-slate-600 dark:text-slate-400">{item.desc}</td>
                            <td className="p-2 font-semibold text-green-600">{item.level}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-3">Kỹ năng (Skills)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 dark:border-slate-800">
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">#</th>
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Kỹ năng</th>
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Mô tả</th>
                          <th className="text-left p-2 font-semibold text-slate-900 dark:text-white">Mức độ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { num: 1, name: "Phân tích Kỹ thuật", desc: "Đọc biểu đồ, xác định tín hiệu", level: "✅ 100%" },
                          { num: 2, name: "Lập trình Backtesting", desc: "Python, Backtrader, VectorBT", level: "✅ 100%" },
                          { num: 3, name: "Tối ưu hóa Chiến lược", desc: "Grid Search, Random Search, Bayesian", level: "✅ 100%" },
                          { num: 4, name: "Quản lý Cảm xúc", desc: "Kỷ luật, Kiên nhẫn, Kiên trì", level: "✅ 100%" },
                          { num: 5, name: "Ghi chép & Phân tích", desc: "Ghi lại giao dịch, phân tích kết quả", level: "✅ 100%" }
                        ].map((item) => (
                          <tr key={item.num} className="border-b border-slate-200 dark:border-slate-800">
                            <td className="p-2 font-semibold text-slate-900 dark:text-white">{item.num}</td>
                            <td className="p-2 text-slate-900 dark:text-white">{item.name}</td>
                            <td className="p-2 text-slate-600 dark:text-slate-400">{item.desc}</td>
                            <td className="p-2 font-semibold text-green-600">{item.level}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 className="font-semibold text-slate-900 dark:text-white mb-2">📚 Đọc chi tiết trong GitBook</h4>
                  <p className="text-slate-700 dark:text-slate-300 text-sm mb-4">
                    Để đọc chi tiết về Backtesting, Optimization, và Trading Psychology, vui lòng truy cập GitBook Documentation.
                  </p>
                  <button onClick={() => window.location.href = '/gitbook-documentation'} className="w-full px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all">
                    📚 Xem GitBook Documentation
                  </button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Next Steps */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30">
          <CardHeader>
            <CardTitle>🎯 Bước tiếp theo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p className="text-slate-700 dark:text-slate-300">
                Bây giờ bạn đã hoàn thành 100% phần Kiến thức & Kỹ năng. Bước tiếp theo:
              </p>
              <ol className="space-y-2 text-slate-700 dark:text-slate-300 list-decimal list-inside">
                <li>Hoàn thành các phần còn lại của System Requirements (Công cụ, Dữ liệu, Quy trình, Quản lý)</li>
                <li>Bắt đầu Phase 3: Phân tích Thị trường chi tiết</li>
                <li>Bắt đầu Phase 4: Triển khai & Backtesting thực tế</li>
                <li>Xây dựng HITS Trading Bot tự động</li>
              </ol>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

