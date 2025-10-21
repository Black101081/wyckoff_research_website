import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Download, ExternalLink } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import Footer from "@/components/Footer";

export default function GitBookDocumentation() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const sections = [
    {
      id: "intro",
      title: "📖 Giới thiệu",
      content: "HITS (Harmonic Integrated Trading System) là phương pháp trading tổng hợp kết hợp thế mạnh của 5 lý thuyết cổ điển: Wyckoff, Dow, Gann, Elliott Wave, và Merrill Analysis."
    },
    {
      id: "phase1",
      title: "Phase 1: Năm Phương pháp Trading",
      content: "Tìm hiểu chi tiết về 5 phương pháp trading: Wyckoff Method, Dow Theory, Gann Theory, Elliott Wave Theory, và Merrill Analysis. Bao gồm nguyên lý, công cụ, và ứng dụng."
    },
    {
      id: "phase2",
      title: "Phase 2: Framework Lý thuyết Tổng hợp",
      content: "Cách kết hợp 5 phương pháp thành một hệ thống tín hiệu tổng hợp. Bao gồm Signal Score, chiến lược vào/thoát, quản lý rủi ro, và quy trình 10 bước."
    },
    {
      id: "phase3",
      title: "Phase 3: Phân tích Thị trường",
      content: "Phân tích chi tiết 4 thị trường: Crypto, Forex, Cổ phiếu, Hàng hóa. Bao gồm ưu/nhược điểm, phương pháp phù hợp, và khung thời gian tốt nhất."
    },
    {
      id: "phase4",
      title: "Phase 4: Triển khai & Backtesting",
      content: "Hướng dẫn backtesting framework, phân tích kết quả, và metrics quan trọng. Bao gồm lộ trình 6-9 tháng từ học tập đến live trading."
    },
    {
      id: "requirements",
      title: "System Requirements",
      content: "Checklist chi tiết về yêu cầu xây dựng hệ thống trading hoàn chỉnh. Bao gồm kiến thức, công cụ, dữ liệu, quy trình, và quản lý."
    }
  ];

  const tableOfContents = [
    { title: "Giới thiệu", level: 1 },
    { title: "HITS là gì?", level: 2 },
    { title: "Tại sao HITS?", level: 2 },
    { title: "Phase 1: Năm Phương pháp Trading", level: 1 },
    { title: "1. Wyckoff Method", level: 2 },
    { title: "2. Dow Theory", level: 2 },
    { title: "3. Gann Theory", level: 2 },
    { title: "4. Elliott Wave Theory", level: 2 },
    { title: "5. Merrill Analysis", level: 2 },
    { title: "Phase 2: Framework Lý thuyết Tổng hợp", level: 1 },
    { title: "Tương tác giữa các Phương pháp", level: 2 },
    { title: "Hệ thống Tín hiệu Tổng hợp", level: 2 },
    { title: "Chiến lược Điểm Vào/Thoát", level: 2 },
    { title: "Quản lý Rủi ro", level: 2 },
    { title: "Quy trình Giao dịch 10 Bước", level: 2 },
    { title: "Phase 3: Phân tích Thị trường", level: 1 },
    { title: "Phase 4: Triển khai & Backtesting", level: 1 },
    { title: "System Requirements", level: 1 },
    { title: "Tài liệu Tham khảo", level: 1 }
  ];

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
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">📚 HITS GitBook Documentation</h1>
              <p className="text-slate-600 dark:text-slate-400">Tài liệu Toàn diện về Harmonic Integrated Trading System</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {/* Document Info */}
        <Card className="mb-8 border-slate-200 dark:border-slate-800 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-6 h-6" />
                  HITS Framework - Tài liệu Toàn diện
                </CardTitle>
                <CardDescription className="mt-2">
                  Phương pháp Trading Tổng hợp Kết hợp 5 Lý thuyết Cổ điển
                </CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Tải PDF
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Phiên bản</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">1.0</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Ngày cập nhật</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">21 Oct 2025</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Số trang</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">30+</p>
              </div>
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400">Tác giả</p>
                <p className="text-lg font-bold text-slate-900 dark:text-white">Manus AI</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Table of Contents */}
        <Card className="mb-8 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle>📑 Mục lục</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tableOfContents.map((item, idx) => (
                <div key={idx} style={{ paddingLeft: `${(item.level - 1) * 20}px` }}>
                  <p className={`text-sm ${item.level === 1 ? 'font-bold text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Document Sections */}
        <div className="space-y-4">
          {sections.map((section) => (
            <Card key={section.id} className="border-slate-200 dark:border-slate-800">
              <CardHeader 
                className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50"
                onClick={() => toggleSection(section.id)}
              >
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{section.title}</CardTitle>
                  <Badge variant={expandedSections[section.id] ? "default" : "outline"}>
                    {expandedSections[section.id] ? "−" : "+"}
                  </Badge>
                </div>
              </CardHeader>
              {expandedSections[section.id] && (
                <CardContent className="border-t border-slate-200 dark:border-slate-800 pt-4">
                  <p className="text-slate-700 dark:text-slate-300 mb-4">{section.content}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Xem chi tiết
                    </Button>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Key Highlights */}
        <Card className="mt-8 border-slate-200 dark:border-slate-800 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30">
          <CardHeader>
            <CardTitle>✨ Điểm nổi bật của Tài liệu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <div className="text-2xl">📊</div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Phân tích Chi tiết</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Giải thích từng phương pháp, công cụ, và ứng dụng</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="text-2xl">🎯</div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Hướng dẫn Thực tế</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Quy trình 10 bước, ví dụ cụ thể, công thức tính toán</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="text-2xl">📈</div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Phân tích Thị trường</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">So sánh 4 thị trường, phương pháp phù hợp, khung thời gian</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="text-2xl">🔬</div>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">Backtesting & Metrics</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">Hướng dẫn backtesting, metrics quan trọng, lộ trình 6-9 tháng</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Download & Share */}
        <Card className="mt-8 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle>📥 Tải xuống & Chia sẻ</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                Tải PDF (30+ trang)
              </Button>
              <Button variant="outline" className="flex-1">
                <ExternalLink className="w-4 h-4 mr-2" />
                Xem Markdown
              </Button>
              <Button variant="outline" className="flex-1">
                Chia sẻ
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Related Resources */}
        <Card className="mt-8 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle>🔗 Tài liệu Liên quan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div onClick={() => window.location.href = '/hits-overview'} className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50">
                <p className="font-semibold text-slate-900 dark:text-white">📖 HITS Overview</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Tổng quan HITS Framework</p>
              </div>
              <div onClick={() => window.location.href = '/hits-calculator'} className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50">
                <p className="font-semibold text-slate-900 dark:text-white">🧮 HITS Calculator</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Công cụ tính Signal Score</p>
              </div>
              <div onClick={() => window.location.href = '/phase-2-framework'} className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-900/50">
                <p className="font-semibold text-slate-900 dark:text-white">📊 Phase 2 Framework</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Framework Lý thuyết Chi tiết</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}

