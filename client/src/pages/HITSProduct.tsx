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
            🎯 Khung HITS
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Hệ thống Giao dịch Tích hợp Hài hòa - Sản phẩm cuối cùng của nghiên cứu của chúng tôi
          </p>
        </div>

        {/* Overview */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardHeader>
            <CardTitle className="text-2xl">HITS là gì?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-slate-700 dark:text-slate-300">
              HITS (Harmonic Integrated Trading System) là một khung giao dịch toàn diện kết hợp sức mạnh của năm phương pháp giao dịch cổ điển: Wyckoff, Dow, Gann, Sóng Elliott và Merrill. Nó cung cấp một cách tiếp cận khoa học, đa chiều để phân tích thị trường với quản lý rủi ro chặt chẽ.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4">
              <div className="text-center p-4 bg-white dark:bg-slate-900/50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">5</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Phương pháp Giao dịch</div>
              </div>
              <div className="text-center p-4 bg-white dark:bg-slate-900/50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">4</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Loại Thị trường</div>
              </div>
              <div className="text-center p-4 bg-white dark:bg-slate-900/50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">10</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Bước Giao dịch</div>
              </div>
              <div className="text-center p-4 bg-white dark:bg-slate-900/50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">78%</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">Lợi nhuận TB (BTC)</div>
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
                <CardTitle>Hệ thống Điểm tín hiệu</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Hệ thống tính điểm độc quyền kết hợp tín hiệu từ 5 phương pháp giao dịch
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
                <CardTitle>Quản lý Rủi ro</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Kiểm soát rủi ro và quản lý kích thước vị thế chặt chẽ dựa trên rủi ro tài khoản
              </p>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Kích thước Vị thế: 1-2% mỗi giao dịch
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Tỷ lệ Rủi ro-Lợi nhuận: Tối thiểu 1:2
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Mức giảm tối đa: Giới hạn 20%
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Cắt lỗ: Luôn được xác định
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <div className="flex items-center gap-2">
                <TrendingUp size={24} className="text-blue-500" />
                <CardTitle>Phân tích Thị trường</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Tối ưu hóa cho 4 loại thị trường khác nhau
              </p>
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm">
                  <span>🪙 Tiền điện tử</span>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">Khuyến nghị</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>💱 Ngoại hối</span>
                  <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">Tốt</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>📈 Chứng khoán</span>
                  <Badge variant="outline">Khá</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>🛢️ Hàng hóa</span>
                  <Badge variant="outline">Khá</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 dark:border-slate-800">
            <CardHeader>
              <div className="flex items-center gap-2">
                <BarChart3 size={24} className="text-purple-500" />
                <CardTitle>Kết quả Backtesting</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Kết quả đã được xác minh trên dữ liệu lịch sử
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
                <CardTitle>🛠️ Công cụ & Tài nguyên</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <a href="/hits-calculator" className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="font-semibold text-slate-900 dark:text-white mb-1">🧮 Máy tính HITS</div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Công cụ tương tác để tính Điểm tín hiệu</p>
              </a>
              <a href="/hits-overview" className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="font-semibold text-slate-900 dark:text-white mb-1">📊 Tổng quan HITS</div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Cấu trúc và quy trình khung chi tiết</p>
              </a>
              <a href="/documentation" className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="font-semibold text-slate-900 dark:text-white mb-1">📚 Tài liệu</div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Cơ sở kiến thức và hướng dẫn đầy đủ</p>
              </a>
            </div>
          </CardContent>
        </Card>

        {/* Getting Started */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
          <CardHeader>
            <CardTitle>🚀 Bắt đầu</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ol className="space-y-3">
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">1.</span>
                <span className="text-slate-700 dark:text-slate-300">Đọc <a href="/documentation" className="text-blue-600 dark:text-blue-400 hover:underline">Tài liệu</a> để hiểu khung HITS</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">2.</span>
                <span className="text-slate-700 dark:text-slate-300">Nghiên cứu phần <a href="/knowledge-skills-details" className="text-blue-600 dark:text-blue-400 hover:underline">Kiến thức & Kỹ năng</a></span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">3.</span>
                <span className="text-slate-700 dark:text-slate-300">Thực hành với <a href="/hits-calculator" className="text-blue-600 dark:text-blue-400 hover:underline">Máy tính HITS</a></span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">4.</span>
                <span className="text-slate-700 dark:text-slate-300">Xem xét <a href="/phase-4-backtesting" className="text-blue-600 dark:text-blue-400 hover:underline">Kết quả Backtesting</a> để xác thực</span>
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-green-600 dark:text-green-400">5.</span>
                <span className="text-slate-700 dark:text-slate-300">Bắt đầu giao dịch với quản lý rủi ro phù hợp</span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </MainLayout>
  );
}

