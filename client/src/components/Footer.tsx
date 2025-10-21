import { Link } from "wouter";

export default function Footer() {
  const siteStructure = [
    {
      section: "Trang Chính",
      links: [
        { name: "Trang Chủ", path: "/" },
      ]
    },
    {
      section: "Phase 1 & 2",
      links: [
        { name: "Phase 2: Framework Lý thuyết", path: "/phase-2-framework" },
      ]
    },
    {
      section: "Phase 3 & 4",
      links: [
        { name: "Phase 3: Phân tích Thị trường", path: "/phase-3-market-analysis" },
        { name: "Phase 4: Backtesting", path: "/phase-4-backtesting" },
      ]
    },
    {
      section: "HITS System",
      links: [
        { name: "HITS Overview", path: "/hits-overview" },
        { name: "HITS Calculator", path: "/hits-calculator" },
      ]
    },
    {
      section: "Tài liệu & Checklist",
      links: [
        { name: "Kiến thức & Kỹ năng", path: "/knowledge-skills-details" },
        { name: "Yêu cầu Hệ thống", path: "/system-requirements" },
        { name: "GitBook Documentation", path: "/gitbook-documentation" },
      ]
    }
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Sitemap */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">📍 Sitemap - Bản đồ Trang Web</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteStructure.map((section, idx) => (
              <div key={idx}>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">{section.section}</h4>
                <ul className="space-y-2">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <Link href={link.path}>
                        <a className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                          → {link.name}
                        </a>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-8 p-4 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
          <h4 className="font-semibold text-slate-900 dark:text-white mb-3">📊 Thống kê Trang Web</h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
            <div>
              <p className="text-slate-600 dark:text-slate-400">Tổng Trang</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">5</p>
            </div>
            <div>
              <p className="text-slate-600 dark:text-slate-400">Phương pháp Trading</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">5</p>
            </div>
            <div>
              <p className="text-slate-600 dark:text-slate-400">Công cụ Tương tác</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">1</p>
            </div>
            <div>
              <p className="text-slate-600 dark:text-slate-400">Checklist Items</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">97</p>
            </div>
            <div>
              <p className="text-slate-600 dark:text-slate-400">Hoàn thành</p>
              <p className="text-xl font-bold text-green-600 dark:text-green-400">31%</p>
            </div>
          </div>
        </div>

        {/* Content Summary */}
        <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
          <h4 className="font-semibold text-slate-900 dark:text-white mb-3">📚 Nội dung Chính</h4>
          <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <li>✅ <strong>5 Phương pháp Trading:</strong> Wyckoff, Dow, Gann, Elliott, Merrill - Phân tích chi tiết & bảng so sánh</li>
            <li>✅ <strong>HITS Framework:</strong> Hệ thống tổng hợp kết hợp 5 phương pháp với Signal Score, Quản lý Rủi ro, Quy trình 10 Bước</li>
            <li>✅ <strong>HITS Calculator:</strong> Công cụ tương tác tính Signal Score, Position Sizing, Risk-Reward Ratio</li>
            <li>✅ <strong>System Requirements:</strong> Checklist 97 items với 31% hoàn thành, lộ trình 6-9 tháng, ngân sách ước tính</li>
            <li>✅ <strong>Phân tích Thị trường:</strong> Crypto, Forex, Cổ phiếu, Hàng hóa - Ưu/nhược điểm & khuyến nghị</li>
          </ul>
        </div>

        {/* Footer Info */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 text-center text-sm text-slate-600 dark:text-slate-400">
          <p>© 2025 Trading Methods Research & HITS System. All rights reserved.</p>
          <p className="mt-2">Lộ trình Nghiên cứu Phương pháp Trading Tổng hợp</p>
          <p className="mt-1">Phiên bản 5.0 - Với Sitemap & System Requirements Checklist</p>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-500">
            Tài liệu này được tạo bởi Manus AI | Ngày: 21 tháng 10 năm 2025
          </p>
        </div>
      </div>
    </footer>
  );
}

