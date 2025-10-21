import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Circle, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function Home() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const phases = [
    {
      id: 1,
      name: "Phase 1: Nghiên cứu Năm Phương pháp",
      status: "completed",
      progress: 100,
      description: "Tìm hiểu chi tiết về Wyckoff, Dow, Gann, Elliott và Merrill",
      items: [
        "✅ Wyckoff Method - Phân tích Cung & Cầu",
        "✅ Dow Theory - Xu hướng & Volume",
        "✅ Gann Theory - Giá & Thời gian",
        "✅ Elliott Wave - Sóng & Fibonacci",
        "✅ Merrill Analysis - Mô hình M & W"
      ]
    },
    {
      id: 2,
      name: "Phase 2: Framework Lý thuyết Tổng hợp",
      status: "completed",
      progress: 100,
      description: "Xây dựng phương pháp kết hợp các thế mạnh của 5 phương pháp",
      items: [
        "✅ Phân tích Tương tác giữa các Phương pháp",
        "✅ Hệ thống Tín hiệu Tổng hợp (Signal Score)",
        "✅ Chiến lược Điểm Vào/Thoát",
        "✅ Quản lý Rủi ro (Position Sizing, Risk-Reward)",
        "✅ Quy trình Giao dịch 10 Bước"
      ]
    },
    {
      id: 3,
      name: "Phase 3: Phân tích Thị trường Phù hợp",
      status: "in-progress",
      progress: 30,
      description: "Xác định thị trường tốt nhất để triển khai phương pháp",
      items: [
        "🔄 Phân tích Crypto (Bitcoin, Ethereum)",
        "🔄 Phân tích Forex (EUR/USD, GBP/USD)",
        "⏳ Phân tích Cổ phiếu (S&P 500, NASDAQ)",
        "⏳ Backtesting trên dữ liệu lịch sử",
        "⏳ Xác định thị trường tối ưu"
      ]
    },
    {
      id: 4,
      name: "Phase 4: Triển khai & Backtesting",
      status: "pending",
      progress: 0,
      description: "Kiểm tra phương pháp trên dữ liệu lịch sử và triển khai thực tế",
      items: [
        "⏳ Xây dựng hệ thống backtesting",
        "⏳ Kiểm tra trên dữ liệu lịch sử 2-3 năm",
        "⏳ Tối ưu hóa các tham số",
        "⏳ Paper trading (giao dịch ảo)",
        "⏳ Triển khai giao dịch thực tế"
      ]
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "in-progress":
        return <AlertCircle className="w-5 h-5 text-blue-500" />;
      default:
        return <Circle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800";
      case "in-progress":
        return "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800";
      default:
        return "bg-gray-50 dark:bg-gray-950/30 border-gray-200 dark:border-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Trading Methods Research</h1>
              <p className="text-slate-600 dark:text-slate-400">Phương pháp Tổng hợp: Wyckoff + Dow + Gann + Elliott + Merrill</p>
            </div>
            <Badge variant="secondary" className="text-sm">v4.0 - Research Roadmap</Badge>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Research Roadmap */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Lộ trình Nghiên cứu</h2>
          <div className="space-y-4">
            {phases.map((phase) => (
              <Card key={phase.id} className={`border-l-4 ${phase.status === 'completed' ? 'border-l-green-500' : phase.status === 'in-progress' ? 'border-l-blue-500' : 'border-l-gray-400'}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(phase.status)}
                      <div>
                        <CardTitle className="text-lg">{phase.name}</CardTitle>
                        <CardDescription>{phase.description}</CardDescription>
                      </div>
                    </div>
                    <Badge variant={phase.status === 'completed' ? 'default' : phase.status === 'in-progress' ? 'secondary' : 'outline'}>
                      {phase.status === 'completed' ? 'Hoàn thành' : phase.status === 'in-progress' ? 'Đang thực hiện' : 'Sắp tới'}
                    </Badge>
                  </div>
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Tiến độ</span>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{phase.progress}%</span>
                    </div>
                    <Progress value={phase.progress} className="h-2" />
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {phase.items.map((item, idx) => (
                      <li key={idx} className="text-sm text-slate-600 dark:text-slate-400">
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Navigation Tabs */}
        <section className="mb-12">
          <Tabs defaultValue="phase1" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="phase1">Phase 1</TabsTrigger>
              <TabsTrigger value="phase2">Phase 2</TabsTrigger>
              <TabsTrigger value="phase3">Phase 3</TabsTrigger>
              <TabsTrigger value="phase4">Phase 4</TabsTrigger>
            </TabsList>

            {/* Phase 1: Five Trading Methods */}
            <TabsContent value="phase1" className="space-y-6 mt-6">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle className="text-2xl">Phase 1: Năm Phương pháp Trading Hàng đầu</CardTitle>
                  <CardDescription>Nghiên cứu chi tiết về Wyckoff, Dow, Gann, Elliott và Merrill</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                    {[
                      { name: "Wyckoff", color: "bg-blue-50 dark:bg-blue-950/30 border-blue-200 dark:border-blue-800", year: "1900s", focus: "Cung-Cầu" },
                      { name: "Dow", color: "bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800", year: "1900s", focus: "Xu hướng" },
                      { name: "Gann", color: "bg-purple-50 dark:bg-purple-950/30 border-purple-200 dark:border-purple-800", year: "1920s", focus: "Giá & Thời gian" },
                      { name: "Elliott", color: "bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800", year: "1930s", focus: "Sóng" },
                      { name: "Merrill", color: "bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800", year: "1980s", focus: "Mô hình" }
                    ].map((method) => (
                      <Card key={method.name} className={`${method.color} border`}>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base">{method.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                          <p><strong>Phát triển:</strong> {method.year}</p>
                          <p><strong>Tập trung:</strong> {method.focus}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Bảng So sánh Chi tiết</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-slate-300 dark:border-slate-700">
                            <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Tiêu chí</th>
                            <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Wyckoff</th>
                            <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Dow</th>
                            <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Gann</th>
                            <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Elliott</th>
                            <th className="text-left py-3 px-3 font-semibold text-slate-900 dark:text-white">Merrill</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-slate-200 dark:border-slate-800">
                            <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Độ Phức tạp</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Thấp</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Cao</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Cao</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                          </tr>
                          <tr className="border-b border-slate-200 dark:border-slate-800">
                            <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Mục tiêu Giá</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                          </tr>
                          <tr className="border-b border-slate-200 dark:border-slate-800">
                            <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Dự báo Thời gian</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Có</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Không</td>
                          </tr>
                          <tr>
                            <td className="py-2 px-3 text-slate-700 dark:text-slate-300 font-medium">Phổ biến</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Cao</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Rất cao</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Trung bình</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Rất cao</td>
                            <td className="py-2 px-3 text-slate-600 dark:text-slate-400">Thấp</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Phase 2: Integrated Framework */}
            <TabsContent value="phase2" className="space-y-6 mt-6">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">Phase 2: Framework Lý thuyết Tổng hợp</CardTitle>
                      <CardDescription>Kết hợp thế mạnh của 5 phương pháp thành một hệ thống giao dịch</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Link href="/phase-2-framework">
                        <a className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-sm font-medium">Phase 2 →</a>
                      </Link>
                      <Link href="/phase-3-market-analysis">
                        <a className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 text-sm font-medium">Phase 3 →</a>
                      </Link>
                      <Link href="/phase-4-backtesting">
                        <a className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 text-sm font-medium">Phase 4 →</a>
                      </Link>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">Hệ thống Tín hiệu Tổng hợp</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-3">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white mb-2">Signal Score Formula:</p>
                          <p className="font-mono bg-slate-100 dark:bg-slate-800 p-2 rounded">
                            (Dow × 1.5) + (Wyckoff × 2) + (Elliott × 1) + (Gann × 1.5) + (Merrill × 1.5)
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Cấp độ Tín hiệu:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Score &gt; 6: Tín hiệu Mạnh (Cấp 3)</li>
                            <li>• Score 4-6: Tín hiệu Trung bình (Cấp 2)</li>
                            <li>• Score &lt; 4: Tín hiệu Yếu (Cấp 1)</li>
                          </ul>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">Quản lý Rủi ro</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-3">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white mb-2">Position Sizing:</p>
                          <p className="font-mono bg-slate-100 dark:bg-slate-800 p-2 rounded">
                            Position = Account Risk / Stop Loss Distance
                          </p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Risk-Reward Ratio:</p>
                          <p>Tối thiểu 1:2 (Lợi nhuận ≥ 2 × Rủi ro)</p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Danh mục:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Max 3-5 giao dịch mở</li>
                            <li>• Max 20% tài khoản/giao dịch</li>
                            <li>• Max 50% tài khoản cùng chiều</li>
                          </ul>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">Chiến lược Điểm Vào</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-3">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Aggressive Entry (Cấp 3)</p>
                          <p>Vào ngay khi tín hiệu xuất hiện</p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Conservative Entry (Cấp 2)</p>
                          <p>Chờ xác nhận bổ sung (breakout, nến)</p>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Scaled Entry (Tất cả)</p>
                          <p>Chia position 3-4 phần, vào từng phần</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">Chiến lược Điểm Thoát</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-3">
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Take Profit (Elliott Wave)</p>
                          <ul className="space-y-1 mt-2">
                            <li>• TP1: 50% mục tiêu</li>
                            <li>• TP2: 100% mục tiêu</li>
                            <li>• TP3: 150% mục tiêu</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900 dark:text-white">Stop Loss</p>
                          <p>Mức hỗ trợ gần nhất hoặc phá vỡ Merrill</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/30">
                    <CardHeader>
                      <CardTitle className="text-base">Quy trình Giao dịch 10 Bước</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600 dark:text-slate-400">
                      <ol className="space-y-2">
                        <li>1. Phân tích Xu hướng Chính (Dow Theory)</li>
                        <li>2. Xác định Giai đoạn Tích lũy/Phân phối (Wyckoff)</li>
                        <li>3. Xác định Vị trí Sóng (Elliott Wave)</li>
                        <li>4. Xác định Thời gian Đảo chiều (Gann)</li>
                        <li>5. Xác định Mô hình Đảo chiều (Merrill)</li>
                        <li>6. Tính Điểm Tín hiệu (Signal Score)</li>
                        <li>7. Xác định Điểm Vào/Thoát</li>
                        <li>8. Thực hiện Giao dịch</li>
                        <li>9. Quản lý Giao dịch (Theo dõi, Điều chỉnh)</li>
                        <li>10. Ghi chép & Phân tích (Rút kinh nghiệm)</li>
                      </ol>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Phase 3: Market Analysis */}
            <TabsContent value="phase3" className="space-y-6 mt-6">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle className="text-2xl">Phase 3: Phân tích Thị trường Phù hợp</CardTitle>
                  <CardDescription>Xác định thị trường tốt nhất để triển khai phương pháp</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">Crypto (Bitcoin, Ethereum)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-3">
                        <div>
                          <p className="font-semibold text-green-600 dark:text-green-400">✅ Ưu điểm:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Thanh khoản rất cao</li>
                            <li>• Giao dịch 24/7</li>
                            <li>• Biến động cao → Cơ hội lợi nhuận lớn</li>
                            <li>• Xu hướng rõ ràng</li>
                            <li>• Dữ liệu lịch sử dài</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-red-600 dark:text-red-400">❌ Nhược điểm:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Biến động quá cao</li>
                            <li>• Tín hiệu giả thường xuyên</li>
                            <li>• Bị ảnh hưởng tin tức đột ngột</li>
                          </ul>
                        </div>
                        <p className="font-semibold text-slate-900 dark:text-white mt-3">📊 Khuyến nghị: Bitcoin & Ethereum trên khung hàng ngày</p>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">Forex (EUR/USD, GBP/USD)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-3">
                        <div>
                          <p className="font-semibold text-green-600 dark:text-green-400">✅ Ưu điểm:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Thanh khoản rất cao</li>
                            <li>• Biến động vừa phải (0.5-1.5%)</li>
                            <li>• Xu hướng rõ ràng</li>
                            <li>• Dữ liệu lịch sử rất dài</li>
                            <li>• Giao dịch liên tục</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-red-600 dark:text-red-400">❌ Nhược điểm:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Bị ảnh hưởng báo cáo kinh tế</li>
                            <li>• Thị trường ngang thường xuyên</li>
                            <li>• Các cặp khác nhau có đặc điểm khác</li>
                          </ul>
                        </div>
                        <p className="font-semibold text-slate-900 dark:text-white mt-3">📊 Khuyến nghị: EUR/USD, GBP/USD trên khung hàng ngày</p>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">Cổ phiếu (S&P 500, NASDAQ)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-3">
                        <div>
                          <p className="font-semibold text-green-600 dark:text-green-400">✅ Ưu điểm:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Thanh khoản cao</li>
                            <li>• Biến động vừa phải</li>
                            <li>• Xu hướng dài hạn rõ ràng</li>
                            <li>• Dữ liệu lịch sử rất dài</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-red-600 dark:text-red-400">❌ Nhược điểm:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Chỉ giao dịch trong giờ làm việc</li>
                            <li>• Bị ảnh hưởng tin tức công ty</li>
                            <li>• Khó giao dịch short</li>
                          </ul>
                        </div>
                        <p className="font-semibold text-slate-900 dark:text-white mt-3">📊 Khuyến nghị: S&P 500, NASDAQ trên khung hàng ngày</p>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">Hàng hóa (Gold, Oil)</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-3">
                        <div>
                          <p className="font-semibold text-green-600 dark:text-green-400">✅ Ưu điểm:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Thanh khoản cao</li>
                            <li>• Biến động vừa phải</li>
                            <li>• Xu hướng dài hạn rõ ràng</li>
                            <li>• Dữ liệu lịch sử dài</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-red-600 dark:text-red-400">❌ Nhược điểm:</p>
                          <ul className="space-y-1 mt-2">
                            <li>• Bị ảnh hưởng yếu tố toàn cầu</li>
                            <li>• Sự kiện đột ngột gây biến động</li>
                            <li>• Thị trường ngang thường xuyên</li>
                          </ul>
                        </div>
                        <p className="font-semibold text-slate-900 dark:text-white mt-3">📊 Khuyến nghị: Gold & Oil trên khung hàng ngày</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/30">
                    <CardHeader>
                      <CardTitle className="text-base">🎯 Khuyến nghị Thị trường Tối ưu</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600 dark:text-slate-400">
                      <p className="mb-3"><strong>Thị trường được khuyến nghị nhất:</strong></p>
                      <ol className="space-y-2">
                        <li><strong>1. Crypto (Bitcoin, Ethereum)</strong> - Thanh khoản cao, giao dịch 24/7, xu hướng rõ ràng</li>
                        <li><strong>2. Forex (EUR/USD, GBP/USD)</strong> - Biến động vừa phải, dữ liệu lịch sử dài, giao dịch liên tục</li>
                      </ol>
                      <p className="mt-3 text-xs text-slate-500 dark:text-slate-500">Lý do: Thanh khoản cao, biến động vừa phải, xu hướng rõ ràng, dữ liệu lịch sử dài, giao dịch 24/7</p>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Phase 4: Implementation & Backtesting */}
            <TabsContent value="phase4" className="space-y-6 mt-6">
              <Card className="border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle className="text-2xl">Phase 4: Triển khai & Backtesting</CardTitle>
                  <CardDescription>Kiểm tra phương pháp trên dữ liệu lịch sử và triển khai thực tế</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">⏳ Sắp tới</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                        <p>• Xây dựng hệ thống backtesting</p>
                        <p>• Kiểm tra trên dữ liệu lịch sử 2-3 năm</p>
                        <p>• Tối ưu hóa các tham số</p>
                        <p>• Paper trading (giao dịch ảo)</p>
                        <p>• Triển khai giao dịch thực tế</p>
                      </CardContent>
                    </Card>

                    <Card className="border-slate-200 dark:border-slate-800">
                      <CardHeader>
                        <CardTitle className="text-base">📊 Mục tiêu</CardTitle>
                      </CardHeader>
                      <CardContent className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
                        <p>• Win rate: &gt; 60%</p>
                        <p>• Risk-reward: &gt; 1:2</p>
                        <p>• Profit factor: &gt; 2.0</p>
                        <p>• Max drawdown: &lt; 20%</p>
                        <p>• ROI hàng tháng: &gt; 5-10%</p>
                      </CardContent>
                    </Card>
                  </div>

                  <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-950/30 dark:to-amber-900/30">
                    <CardHeader>
                      <CardTitle className="text-base">📝 Lưu ý</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600 dark:text-slate-400">
                      <p>Phase 4 sẽ bắt đầu sau khi Phase 3 hoàn thành. Chúng ta sẽ xây dựng hệ thống backtesting chi tiết để kiểm tra phương pháp trên dữ liệu lịch sử thực tế.</p>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* HITS Framework Section */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/30 dark:to-blue-950/30 border-purple-200 dark:border-purple-800">
            <CardHeader>
              <CardTitle className="text-2xl">🎯 HARMONIC INTEGRATED TRADING SYSTEM (HITS)</CardTitle>
              <CardDescription>Phương pháp Trading Tổng hợp Hoàn chỉnh</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700 dark:text-slate-300">
                HITS là phương pháp trading tổng hợp kết hợp thế mạnh của Wyckoff, Dow, Gann, Elliott Wave, và Merrill. Hệ thống này cung cấp một cách tiếp cận toàn diện với xác nhận đa chiều, quản lý rủi ro chặt chẽ, và khả năng thích ứng cao.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div onClick={() => window.location.href = '/hits-overview'} className="cursor-pointer">
                  <Card className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">📖 Tổng quan HITS</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600 dark:text-slate-400">
                      <p>Khám phá cấu trúc, quy trình, và phân tích thị trường của HITS</p>
                    </CardContent>
                  </Card>
                </div>
                <div onClick={() => window.location.href = '/hits-calculator'} className="cursor-pointer">
                  <Card className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">🧮 HITS Calculator</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600 dark:text-slate-400">
                      <p>Công cụ tương tác để tính Signal Score và phân tích giao dịch</p>
                    </CardContent>
                  </Card>
                </div>
                <div onClick={() => window.location.href = '/system-requirements'} className="cursor-pointer">
                  <Card className="border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">📋 Yêu cầu Hệ thống</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-slate-600 dark:text-slate-400">
                      <p>Checklist chi tiết & tình trạng hoàn thành (31%)</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* GitBook Documentation */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950/30 dark:to-pink-950/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>📚</span> GitBook Documentation
              </CardTitle>
              <CardDescription>Tài liệu Toàn diện về HITS Framework - 30+ Trang</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-700 dark:text-slate-300">
                Tài liệu GitBook toàn diện bao gồm tất cả kiến thức về HITS Framework, từ giới thiệu, 5 phương pháp trading, framework lý thuyết tổng hợp, phân tích thị trường, đến triển khai và backtesting.
              </p>
              <button onClick={() => window.location.href = '/gitbook-documentation'} className="w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all">
                📚 Xem GitBook Documentation
              </button>
            </CardContent>
          </Card>
        </section>

        {/* Download Section */}
        <section className="mb-12">
          <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
            <CardHeader>
              <CardTitle className="text-2xl">📥 Tài liệu Tham khảo</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-slate-600 dark:text-slate-400">
                Bạn có thể tải xuống các tài liệu chi tiết về từng phase:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="border-slate-200 dark:border-slate-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Phase 1: Năm Phương pháp</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-slate-600 dark:text-slate-400">
                    <p>Tài liệu chi tiết về Wyckoff, Dow, Gann, Elliott, Merrill</p>
                  </CardContent>
                </Card>
                <Card className="border-slate-200 dark:border-slate-800">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Phase 2: Framework Tổng hợp</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs text-slate-600 dark:text-slate-400">
                    <p>Hệ thống tín hiệu, quản lý rủi ro, quy trình giao dịch</p>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}

