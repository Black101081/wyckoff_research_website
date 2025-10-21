import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Calculator, Zap } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function HITSOverview() {
  const [activeTab, setActiveTab] = useState("overview");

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
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">HITS Framework</h1>
              <p className="text-slate-600 dark:text-slate-400">Harmonic Integrated Trading System</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 dark:border-slate-800">
          {[
            { id: "overview", label: "📖 Tổng quan", icon: BookOpen },
            { id: "structure", label: "🏗️ Cấu trúc", icon: Zap },
            { id: "process", label: "⚙️ Quy trình", icon: Calculator },
            { id: "markets", label: "📊 Thị trường", icon: Zap },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 font-semibold transition-all border-b-2 ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600 dark:text-blue-400"
                  : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
              <CardHeader>
                <CardTitle className="text-2xl">HARMONIC INTEGRATED TRADING SYSTEM (HITS)</CardTitle>
                <CardDescription>Phương pháp Trading Tổng hợp Kết hợp 5 Phương pháp Hàng đầu</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-700 dark:text-slate-300">
                  HITS là một hệ thống trading tổng hợp được phát triển bằng cách kết hợp thế mạnh của năm phương pháp phân tích kỹ thuật hàng đầu: <strong>Wyckoff, Dow, Gann, Elliott Wave, và Merrill</strong>.
                </p>
                <p className="text-slate-700 dark:text-slate-300">
                  Tên gọi "HITS" phản ánh sự kết hợp <strong>hài hòa (Harmonic)</strong> của các phương pháp này, tạo ra một hệ thống giao dịch mạnh mẽ, linh hoạt, và có khả năng thích ứng cao với các điều kiện thị trường khác nhau.
                </p>
              </CardContent>
            </Card>

            {/* Five Methods */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">5 Phương pháp Cơ bản</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { name: "Wyckoff", focus: "Cung & Cầu", weight: "2.0x" },
                  { name: "Dow", focus: "Xu hướng", weight: "1.5x" },
                  { name: "Gann", focus: "Giá & Thời gian", weight: "1.5x" },
                  { name: "Elliott", focus: "Sóng & Fibonacci", weight: "1.0x" },
                  { name: "Merrill", focus: "Mô hình M & W", weight: "1.5x" },
                ].map(method => (
                  <Card key={method.name} className="border-slate-200 dark:border-slate-800">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">{method.name}</CardTitle>
                      <Badge variant="outline" className="w-fit">{method.weight}</Badge>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{method.focus}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Why HITS */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>Tại sao HITS?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex gap-4">
                    <div className="text-2xl">✅</div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">Xác nhận Đa chiều</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Sử dụng nhiều phương pháp để xác nhận một tín hiệu, giảm tín hiệu giả</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-2xl">✅</div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">Bổ sung Lẫn nhau</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Mỗi phương pháp bổ sung cho những điểm yếu của phương pháp khác</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-2xl">✅</div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">Linh hoạt Thích ứng</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Có thể điều chỉnh chiến lược dựa trên điều kiện thị trường</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-2xl">✅</div>
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-white">Quản lý Rủi ro Tốt</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Có các quy tắc rõ ràng về Position Sizing và Stop Loss</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Signal Score */}
            <Card className="border-slate-200 dark:border-slate-800">
              <CardHeader>
                <CardTitle>Signal Score & Cấp độ Tín hiệu</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <th className="text-left py-2 px-3 font-semibold">Cấp độ</th>
                        <th className="text-center py-2 px-3 font-semibold">Score</th>
                        <th className="text-center py-2 px-3 font-semibold">Xác suất</th>
                        <th className="text-center py-2 px-3 font-semibold">Kích thước</th>
                        <th className="text-left py-2 px-3 font-semibold">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <td className="py-2 px-3 font-semibold text-gray-600">Cấp 1 (Yếu)</td>
                        <td className="text-center py-2 px-3">&lt; 2.0</td>
                        <td className="text-center py-2 px-3">40-50%</td>
                        <td className="text-center py-2 px-3">0%</td>
                        <td className="py-2 px-3">❌ Không giao dịch</td>
                      </tr>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <td className="py-2 px-3 font-semibold text-blue-600">Cấp 2 (Trung bình)</td>
                        <td className="text-center py-2 px-3">2.0 - 4.0</td>
                        <td className="text-center py-2 px-3">60-70%</td>
                        <td className="text-center py-2 px-3">50%</td>
                        <td className="py-2 px-3">⚠️ Cẩn thận</td>
                      </tr>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <td className="py-2 px-3 font-semibold text-green-600">Cấp 3 (Mạnh)</td>
                        <td className="text-center py-2 px-3">4.0 - 6.0</td>
                        <td className="text-center py-2 px-3">75-85%</td>
                        <td className="text-center py-2 px-3">100%</td>
                        <td className="py-2 px-3">✅ Bình thường</td>
                      </tr>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <td className="py-2 px-3 font-semibold text-purple-600">Cấp 4 (Rất mạnh)</td>
                        <td className="text-center py-2 px-3">&gt; 6.0</td>
                        <td className="text-center py-2 px-3">85-95%</td>
                        <td className="text-center py-2 px-3">150%</td>
                        <td className="py-2 px-3">🚀 Tích cực</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Structure Tab */}
        {activeTab === "structure" && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">10 Thành phần Cấu trúc HITS</h2>

            {[
              {
                num: "1",
                title: "Phân tích Thị trường",
                desc: "Sử dụng Dow Theory để xác định điều kiện thị trường (Uptrend, Downtrend, Sideways)",
              },
              {
                num: "2",
                title: "Tín hiệu Vào",
                desc: "Kết hợp tín hiệu từ 5 phương pháp (Wyckoff, Dow, Elliott, Gann, Merrill)",
              },
              {
                num: "3",
                title: "Signal Score",
                desc: "Tính toán điểm tín hiệu dựa trên trọng số của mỗi phương pháp",
              },
              {
                num: "4",
                title: "Chiến lược Vào",
                desc: "3 chiến lược: Aggressive, Conservative, Scaled Entry",
              },
              {
                num: "5",
                title: "Mục tiêu Lợi nhuận",
                desc: "Sử dụng Elliott Wave để xác định TP1, TP2, TP3",
              },
              {
                num: "6",
                title: "Điểm Dừng Lỗ",
                desc: "Sử dụng hỗ trợ/kháng cự, ATR, Merrill, Gann angles",
              },
              {
                num: "7",
                title: "Quản lý Vị trí",
                desc: "Position Sizing dựa trên Risk per trade (1-2% tài khoản)",
              },
              {
                num: "8",
                title: "Quản lý Danh mục",
                desc: "Tối đa 3-5 giao dịch mở, 20% tài khoản/giao dịch",
              },
              {
                num: "9",
                title: "Quy tắc Thoát",
                desc: "Take Profit, Stop Loss, Trailing Stop, Time-based Exit",
              },
              {
                num: "10",
                title: "Quản lý Tâm lý",
                desc: "Kỷ luật, không thay đổi SL, nghỉ ngơi sau thua lỗ",
              },
            ].map(item => (
              <Card key={item.num} className="border-slate-200 dark:border-slate-800">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-blue-500 text-white font-bold">
                        {item.num}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Process Tab */}
        {activeTab === "process" && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Quy trình Xây dựng Chiến lược (10 Bước)</h2>

            {[
              { step: "1", title: "Định nghĩa Mục tiêu", desc: "Xác định mục tiêu lợi nhuận, rủi ro, thị trường, khung thời gian" },
              { step: "2", title: "Nghiên cứu Thị trường", desc: "Phân tích lịch sử, xác định mô hình, điều kiện, sự kiện" },
              { step: "3", title: "Xây dựng Tín hiệu Vào", desc: "Xác định điều kiện vào, kiểm chứng, tính tỷ lệ thắng" },
              { step: "4", title: "Xác định TP & SL", desc: "Xác định mục tiêu, Stop Loss, Risk-Reward Ratio" },
              { step: "5", title: "Xây dựng Position Sizing", desc: "Xác định kích thước giao dịch, quy tắc danh mục" },
              { step: "6", title: "Backtesting", desc: "Kiểm chứng trên 2-3 năm dữ liệu, tính chỉ số hiệu suất" },
              { step: "7", title: "Paper Trading", desc: "Giao dịch ảo 1-3 tháng, điều chỉnh tham số" },
              { step: "8", title: "Triển khai Thực tế", desc: "Bắt đầu với kích thước nhỏ, theo dõi hiệu suất" },
              { step: "9", title: "Cải tiến Liên tục", desc: "Phân tích thua lỗ, điều chỉnh, kiểm chứng" },
              { step: "10", title: "Tài liệu & Chia sẻ", desc: "Ghi chép, tạo hướng dẫn, chia sẻ kinh nghiệm" },
            ].map(item => (
              <Card key={item.step} className="border-slate-200 dark:border-slate-800">
                <CardContent className="pt-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-500 text-white font-bold">
                        {item.step}
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Markets Tab */}
        {activeTab === "markets" && (
          <div className="space-y-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Phân tích Thị trường Phù hợp</h2>

            {[
              {
                name: "Crypto (Bitcoin, Ethereum)",
                pros: ["Thanh khoản rất cao", "Giao dịch 24/7", "Biến động cao", "Xu hướng rõ ràng", "Dữ liệu lịch sử dài"],
                cons: ["Biến động quá cao", "Tín hiệu giả thường xuyên", "Bị ảnh hưởng tin tức"],
                recommendation: "⭐⭐⭐⭐⭐ Rất phù hợp - Bitcoin & Ethereum trên khung hàng ngày",
              },
              {
                name: "Forex (EUR/USD, GBP/USD)",
                pros: ["Thanh khoản rất cao", "Biến động vừa phải", "Xu hướng rõ ràng", "Dữ liệu lịch sử dài", "Giao dịch liên tục"],
                cons: ["Bị ảnh hưởng báo cáo kinh tế", "Thị trường ngang thường xuyên", "Các cặp khác nhau"],
                recommendation: "⭐⭐⭐⭐⭐ Rất phù hợp - EUR/USD, GBP/USD trên khung hàng ngày",
              },
              {
                name: "Cổ phiếu (S&P 500, NASDAQ)",
                pros: ["Thanh khoản cao", "Biến động vừa phải", "Xu hướng dài hạn rõ ràng", "Dữ liệu lịch sử dài"],
                cons: ["Chỉ giao dịch trong giờ làm việc", "Bị ảnh hưởng tin tức công ty", "Khó giao dịch short"],
                recommendation: "⭐⭐⭐⭐ Phù hợp - S&P 500, NASDAQ trên khung hàng ngày",
              },
              {
                name: "Hàng hóa (Gold, Oil)",
                pros: ["Thanh khoản cao", "Biến động vừa phải", "Xu hướng dài hạn rõ ràng", "Dữ liệu lịch sử dài"],
                cons: ["Bị ảnh hưởng yếu tố toàn cầu", "Sự kiện đột ngột", "Thị trường ngang"],
                recommendation: "⭐⭐⭐ Phù hợp - Gold & Oil trên khung hàng ngày",
              },
            ].map(market => (
              <Card key={market.name} className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle>{market.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold text-green-600 dark:text-green-400 mb-2">✅ Ưu điểm</h4>
                      <ul className="space-y-1">
                        {market.pros.map((pro, idx) => (
                          <li key={idx} className="text-sm text-slate-600 dark:text-slate-400">• {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">❌ Nhược điểm</h4>
                      <ul className="space-y-1">
                        {market.cons.map((con, idx) => (
                          <li key={idx} className="text-sm text-slate-600 dark:text-slate-400">• {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{market.recommendation}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-12 flex flex-wrap gap-4 justify-center">
          <Link href="/hits-calculator">
            <a>
              <Button className="bg-blue-500 hover:bg-blue-600">
                <Calculator className="w-4 h-4 mr-2" />
                Sử dụng HITS Calculator
              </Button>
            </a>
          </Link>
          <Button variant="outline">
            <BookOpen className="w-4 h-4 mr-2" />
            Tải PDF Đầy đủ
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-sm text-slate-600 dark:text-slate-400">
            <p>© 2025 HITS - Harmonic Integrated Trading System</p>
            <p className="mt-2">Phương pháp Trading Tổng hợp Kết hợp 5 Phương pháp Hàng đầu</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

