import { useState, useEffect } from 'react';
import MarkdownRenderer from '@/components/MarkdownRenderer';
import { ChevronRight, BookOpen, FileText } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Footer from '@/components/Footer';

export default function Documentation() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [selectedDocPath, setSelectedDocPath] = useState<string | null>(null);

  useEffect(() => {
    // Set a default document to display when the component mounts
    if (!selectedDocPath && sections.length > 0 && sections[0].subsections.length > 0) {
      setSelectedDocPath(sections[0].subsections[0].filePath);
    }
  }, [selectedDocPath]);

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const sections = [
    {
      id: 'intro',
      title: 'Giới thiệu',
      icon: '📖',
      subsections: [
        { title: 'Về HITS', filePath: '/src/docs/introduction.md#Giới thiệu-về-HITS-Framework' },
        { title: 'Tại sao lại là HITS', filePath: '/src/docs/introduction.md#Tại-sao-lại-là-HITS' },
        { title: 'Hướng dẫn Bắt đầu Nhanh', filePath: '/src/docs/introduction.md#Hướng-dẫn-Bắt-đầu-Nhanh' }
      ]
    },
    {
      id: 'phase1',
      title: 'Giai đoạn 1: Các Phương pháp Giao dịch',
      icon: '📊',
      subsections: [
        { title: 'Phương pháp Wyckoff', filePath: '/src/docs/phase1_trading_methods.md#1-Phương-pháp-Wyckoff' },
        { title: 'Lý thuyết Dow', filePath: '/src/docs/phase1_trading_methods.md#2-Lý-thuyết-Dow' },
        { title: 'Lý thuyết Gann', filePath: '/src/docs/phase1_trading_methods.md#3-Lý-thuyết-Gann' },
        { title: 'Sóng Elliott', filePath: '/src/docs/phase1_trading_methods.md#4-Sóng-Elliott' },
        { title: 'Phân tích Merrill', filePath: '/src/docs/phase1_trading_methods.md#5-Phân-tích-Merrill' }
      ]
    },
    {
      id: 'phase2',
      title: 'Giai đoạn 2: Khung HITS',
      icon: '🔧',
      subsections: [
        { title: 'Hệ thống Điểm tín hiệu', filePath: '/src/docs/phase2_framework.md#1-Hệ-thống-Điểm-tín-hiệu-Signal-Score-System' },
        { title: 'Quản lý Rủi ro', filePath: '/src/docs/phase2_framework.md#2-Quản-lý-Rủi-ro-Risk-Management' },
        { title: 'Chiến lược Vào & Thoát lệnh', filePath: '/src/docs/phase2_framework.md#3-Chiến-lược-Vào-Thoát-lệnh-Entry-Exit-Strategy' },
        { title: 'Quy trình Giao dịch (10 Bước)', filePath: '/src/docs/phase2_framework.md#4-Quy-trình-Giao-dịch-10-Bước' }
      ]
    },
    {
      id: 'phase3',
      title: 'Giai đoạn 3: Phân tích Thị trường',
      icon: '💹',
      subsections: [
        { title: 'Thị trường Tiền điện tử', filePath: '/src/docs/phase3_market_analysis.md#1-Thị-trường-Tiền-điện-tử-Cryptocurrency-Market' },
        { title: 'Thị trường Ngoại hối', filePath: '/src/docs/phase3_market_analysis.md#2-Thị-trường-Ngoại-hối-Forex-Market' },
        { title: 'Thị trường Chứng khoán', filePath: '/src/docs/phase3_market_analysis.md#3-Thị-trường-Chứng-khoán-Stock-Market' },
        { title: 'Thị trường Hàng hóa', filePath: '/src/docs/phase3_market_analysis.md#4-Thị-trường-Hàng-hóa-Commodities-Market' },
        { title: 'Vàng (XAU/USD)', filePath: '/src/docs/phase3_market_analysis.md#Vàng-XAUUSD' },
        { title: 'Dầu (WTI/USOIL)', filePath: '/src/docs/phase3_market_analysis.md#Dầu-WTIUSOIL' }
      ]
    },
    {
      id: 'phase4',
      title: 'Giai đoạn 4: Backtesting',
      icon: '📈',
      subsections: [
        { title: 'Phương pháp Backtesting', filePath: '/src/docs/phase4_backtesting.md#1-Phương-pháp-Backtesting' },
        { title: 'Kết quả & Phân tích', filePath: '/src/docs/phase4_backtesting.md#2-Kết-quả-Phân-tích-Ví-dụ' },
        { title: 'Kỹ thuật Tối ưu hóa', filePath: '/src/docs/phase4_backtesting.md#3-Tối-ưu-hóa-Tham-số' }
      ]
    },
    {
      id: 'knowledge',
      title: 'Kiến thức & Kỹ năng',
      icon: '🎓',
      subsections: [
        { title: '5 Phương pháp Giao dịch', filePath: '/src/docs/phase1_trading_methods.md' },
        { title: 'Tích hợp Khung HITS', filePath: '/src/docs/phase2_framework.md' },
        { title: 'Quản lý Rủi ro', filePath: '/src/docs/phase2_framework.md#2-Quản-lý-Rủi-ro-Risk-Management' },
        { title: 'Backtesting & Tối ưu hóa', filePath: '/src/docs/phase4_backtesting.md' },
        { title: 'Tâm lý Giao dịch', filePath: '/src/docs/phase2_framework.md#4-Quy-trình-Giao-dịch-10-Bước' }
      ]
    },
    {
      id: 'references',
      title: 'Tài liệu Tham khảo',
      icon: '📚',
      subsections: [
        { title: 'Sách & Tác giả', filePath: '/src/docs/references.md' },
        { title: 'Tài nguyên Trực tuyến', filePath: '/src/docs/references.md' },
        { title: 'Công cụ & Phần mềm', filePath: '/src/docs/references.md' }
      ]
    }
  ];

  return (
    <MainLayout currentSection="documentation">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            📚 Tài liệu
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Cơ sở kiến thức toàn diện cho nghiên cứu và phát triển Khung HITS
          </p>
        </div>

        {/* Documentation Sections */}
        <div className="space-y-4">
          {sections.map((section) => (
            <Card key={section.id} className="border-slate-200 dark:border-slate-800">
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full text-left"
              >
                <CardHeader className="pb-3 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{section.icon}</span>
                      <CardTitle className="text-lg">{section.title}</CardTitle>
                    </div>
                    <ChevronRight
                      size={20}
                      className={`transition-transform ${
                        expandedSections[section.id] ? 'rotate-90' : ''
                      }`}
                    />
                  </div>
                </CardHeader>
              </button>

              {expandedSections[section.id] && (
                <CardContent className="space-y-2 border-t border-slate-200 dark:border-slate-800">
                  {section.subsections.map((subsection, idx) => (
                    <a
                      key={idx}
                      onClick={() => setSelectedDocPath(subsection.filePath)}
                      href={`/documentation?doc=${encodeURIComponent(subsection.filePath)}`}
                      className="flex items-center gap-2 p-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                    >
                      <FileText size={16} className="text-blue-500" />
                      <span className={`font-medium ${selectedDocPath === subsection.filePath ? 'text-blue-600 dark:text-blue-400' : ''}`}>{subsection.title}</span>
                    </a>
                  ))}
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Document Content */}
        {selectedDocPath && (
          <Card className="border-slate-200 dark:border-slate-800">
            <CardContent className="p-6">
              <MarkdownRenderer filePath={selectedDocPath} />
            </CardContent>
          </Card>
        )}

        {/* Quick Stats */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardHeader>
            <CardTitle className="text-lg">📊 Thống kê Tài liệu</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">7</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Phần Chính</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">30+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Trang</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">5</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Phương pháp Giao dịch</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">4</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Thị trường</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </MainLayout>
  );
}

