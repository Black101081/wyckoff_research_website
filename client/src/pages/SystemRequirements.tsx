import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, CheckCircle2, AlertCircle, Clock } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function SystemRequirements() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const requirements = [
    {
      category: "Kiến thức & Kỹ năng",
      completion: 100,
      items: [
        { name: "Wyckoff Method", status: "completed" },
        { name: "Dow Theory", status: "completed" },
        { name: "Elliott Wave", status: "completed" },
        { name: "Gann Theory", status: "completed" },
        { name: "Merrill Analysis", status: "completed" },
        { name: "Quản lý Rủi ro", status: "completed" },
        { name: "Chỉ báo Kỹ thuật", status: "in-progress" },
        { name: "Phân tích Volume", status: "in-progress" },
        { name: "Kiến thức Tài chính", status: "in-progress" },
        { name: "Kỹ năng Tâm lý", status: "in-progress" },
        { name: "Backtesting", status: "completed" },
        { name: "Ghi chép & Phân tích", status: "completed" },
      ]
    },
    {
      category: "Công cụ & Phần mềm",
      completion: 53,
      items: [
        { name: "TradingView", status: "completed" },
        { name: "MetaTrader", status: "completed" },
        { name: "Thinkorswim", status: "completed" },
        { name: "Ninjatrader", status: "completed" },
        { name: "Excel / Google Sheets", status: "completed" },
        { name: "Notion / Obsidian", status: "completed" },
        { name: "GitHub", status: "completed" },
        { name: "Slack / Discord", status: "completed" },
        { name: "Python + Backtrader", status: "in-progress" },
        { name: "Python + VectorBT", status: "in-progress" },
        { name: "Edgewonk", status: "pending" },
        { name: "Myfxbook", status: "pending" },
        { name: "Amibroker", status: "pending" },
        { name: "Sàn Giao dịch", status: "completed" },
        { name: "Sàn Forex", status: "completed" },
      ]
    },
    {
      category: "Dữ liệu & Tài nguyên",
      completion: 50,
      items: [
        { name: "Dữ liệu OHLC", status: "completed" },
        { name: "Dữ liệu Volume", status: "completed" },
        { name: "Dữ liệu Intraday", status: "completed" },
        { name: "Dữ liệu Dài hạn", status: "completed" },
        { name: "Dữ liệu Sự kiện", status: "in-progress" },
        { name: "Sách & Tài liệu", status: "in-progress" },
        { name: "Cộng đồng Trading", status: "pending" },
        { name: "Mentor / Coach", status: "pending" },
      ]
    },
    {
      category: "Quy trình & Phương pháp",
      completion: 30,
      items: [
        { name: "Định nghĩa Mục tiêu", status: "completed" },
        { name: "Nghiên cứu Thị trường", status: "completed" },
        { name: "Xây dựng Tín hiệu Vào", status: "completed" },
        { name: "Xác định TP & SL", status: "in-progress" },
        { name: "Quản lý Vị trí", status: "in-progress" },
        { name: "Backtesting", status: "in-progress" },
        { name: "Paper Trading", status: "pending" },
        { name: "Triển khai Thực tế", status: "pending" },
        { name: "Cải tiến Liên tục", status: "pending" },
        { name: "Tài liệu & Chia sẻ", status: "pending" },
      ]
    },
    {
      category: "Quản lý & Tổ chức",
      completion: 13,
      items: [
        { name: "Quản lý Tài khoản", status: "completed" },
        { name: "Quản lý Thời gian", status: "in-progress" },
        { name: "Quản lý Tâm lý", status: "in-progress" },
        { name: "Kích thước Tài khoản", status: "pending" },
        { name: "Quản lý Tài khoản Chi tiết", status: "pending" },
        { name: "Kế hoạch Nghỉ ngơi", status: "pending" },
        { name: "Hỗ trợ Xã hội", status: "pending" },
        { name: "Theo dõi Hiệu suất", status: "pending" },
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case "in-progress":
        return <AlertCircle className="w-4 h-4 text-blue-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500">✅ Hoàn thành</Badge>;
      case "in-progress":
        return <Badge className="bg-blue-500">🔄 Đang thực hiện</Badge>;
      default:
        return <Badge variant="outline">⏳ Sắp tới</Badge>;
    }
  };

  const totalCompletion = Math.round(
    requirements.reduce((sum, req) => sum + req.completion, 0) / requirements.length
  );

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
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Yêu cầu Xây dựng Hệ thống Trading</h1>
              <p className="text-slate-600 dark:text-slate-400">Checklist Chi tiết & Tình trạng Hoàn thành</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Overall Progress */}
        <Card className="mb-12 border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30">
          <CardHeader>
            <CardTitle className="text-2xl">Tổng Tiến độ Hoàn thành</CardTitle>
            <CardDescription>Tất cả các danh mục yêu cầu</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold text-slate-900 dark:text-white">{totalCompletion}%</span>
                <span className="text-sm text-slate-600 dark:text-slate-400">Hoàn thành</span>
              </div>
              <Progress value={totalCompletion} className="h-3" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="p-4 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <p className="text-sm text-green-700 dark:text-green-300">✅ Hoàn thành</p>
                <p className="text-2xl font-bold text-green-900 dark:text-green-100">30/97</p>
              </div>
              <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <p className="text-sm text-blue-700 dark:text-blue-300">🔄 Đang thực hiện</p>
                <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">20/97</p>
              </div>
              <div className="p-4 bg-gray-100 dark:bg-gray-900/30 rounded-lg">
                <p className="text-sm text-gray-700 dark:text-gray-300">⏳ Sắp tới</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">47/97</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Requirements by Category */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Chi tiết theo Danh mục</h2>

          {requirements.map((req, idx) => (
            <Card key={idx} className="border-slate-200 dark:border-slate-800">
              <CardHeader 
                className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50"
                onClick={() => toggleSection(req.category)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-grow">
                    <CardTitle className="text-lg">{req.category}</CardTitle>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{req.completion}%</p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">Hoàn thành</p>
                    </div>
                    <div className="w-24">
                      <Progress value={req.completion} className="h-2" />
                    </div>
                  </div>
                </div>
              </CardHeader>

              {expandedSections[req.category] && (
                <CardContent className="space-y-3">
                  {req.items.map((item, itemIdx) => (
                    <div key={itemIdx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(item.status)}
                        <span className="text-slate-900 dark:text-white">{item.name}</span>
                      </div>
                      {getStatusBadge(item.status)}
                    </div>
                  ))}
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Timeline */}
        <Card className="mt-12 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle>Lộ trình 6-9 tháng</CardTitle>
            <CardDescription>Các giai đoạn xây dựng hệ thống trading</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { phase: "Giai đoạn 1", name: "Chuẩn bị", weeks: "2 tuần", status: "completed" },
                { phase: "Giai đoạn 2", name: "Học tập", weeks: "6 tuần", status: "completed" },
                { phase: "Giai đoạn 3", name: "Xây dựng Chiến lược", weeks: "4 tuần", status: "in-progress" },
                { phase: "Giai đoạn 4", name: "Backtesting", weeks: "4 tuần", status: "in-progress" },
                { phase: "Giai đoạn 5", name: "Paper Trading", weeks: "8 tuần", status: "pending" },
                { phase: "Giai đoạn 6", name: "Triển khai Thực tế", weeks: "4-12 tuần", status: "pending" },
                { phase: "Giai đoạn 7", name: "Cải tiến Liên tục", weeks: "Ongoing", status: "pending" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-20">
                    <Badge variant={item.status === "completed" ? "default" : item.status === "in-progress" ? "secondary" : "outline"}>
                      {item.status === "completed" ? "✅" : item.status === "in-progress" ? "🔄" : "⏳"}
                    </Badge>
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold text-slate-900 dark:text-white">{item.phase}: {item.name}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">{item.weeks}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Budget */}
        <Card className="mt-12 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle>Ngân sách Ước tính</CardTitle>
            <CardDescription>Chi phí xây dựng hệ thống trading hoàn chỉnh</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { item: "TradingView Pro", cost: "$135", note: "9 tháng × $15/tháng" },
                { item: "Sách & Tài liệu", cost: "$100-200", note: "Sách, khóa học online" },
                { item: "Công cụ Backtesting", cost: "$0-300", note: "Miễn phí hoặc Amibroker" },
                { item: "Công cụ Quản lý", cost: "$0-100", note: "Miễn phí hoặc Edgewonk" },
                { item: "Sàn Giao dịch", cost: "$0", note: "Miễn phí (không có phí cơ bản)" },
                { item: "Cộng đồng & Mentor", cost: "$0-500", note: "Tùy chọn" },
                { item: "Tài khoản Giao dịch", cost: "$1,000-10,000+", note: "Tùy theo chiến lược" },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/30 rounded-lg">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{item.item}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{item.note}</p>
                  </div>
                  <p className="font-bold text-slate-900 dark:text-white">{item.cost}</p>
                </div>
              ))}
              <div className="mt-6 p-4 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <p className="text-sm text-blue-700 dark:text-blue-300">Tổng cộng</p>
                <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">$1,235 - $11,235+</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card className="mt-12 border-slate-200 dark:border-slate-800 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30">
          <CardHeader>
            <CardTitle>Khuyến nghị Tiếp theo</CardTitle>
            <CardDescription>Các bước ưu tiên trong 4 tuần tới</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">🔴 Ưu tiên Cao (Tuần tới)</h4>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li>✓ Hoàn thành Giai đoạn 3: Xây dựng Chiến lược chi tiết</li>
                <li>✓ Bắt đầu Giai đoạn 4: Backtesting với Python + Backtrader</li>
                <li>✓ Cài đặt công cụ quản lý giao dịch (Edgewonk hoặc Excel)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">🟡 Ưu tiên Trung bình (2-4 tuần)</h4>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li>✓ Hoàn thành Giai đoạn 4: Backtesting & Tối ưu hóa</li>
                <li>✓ Bắt đầu Giai đoạn 5: Paper Trading</li>
                <li>✓ Học thêm về chỉ báo kỹ thuật & tâm lý giao dịch</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-3">🟢 Ưu tiên Thấp (1-2 tháng)</h4>
              <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li>✓ Hoàn thành Giai đoạn 5: Paper Trading</li>
                <li>✓ Bắt đầu Giai đoạn 6: Triển khai Thực tế</li>
                <li>✓ Xây dựng kế hoạch Cải tiến Liên tục</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* GitBook Link */}
        <Card className="mt-12 border-slate-200 dark:border-slate-800 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30">
          <CardHeader>
            <CardTitle>📚 Tài liệu GitBook Toàn diện</CardTitle>
            <CardDescription>Đọc chi tiết về tất cả các phần của HITS Framework</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-slate-700 dark:text-slate-300 mb-4">
              Để đọc chi tiết về tất cả các phần của HITS Framework, bao gồm Backtesting, Optimization, Trading Psychology, và System Requirements, vui lòng truy cập GitBook Documentation.
            </p>
            <button onClick={() => window.location.href = '/gitbook-documentation'} className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all">
              📚 Xem GitBook Documentation
            </button>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

