import { Link } from "wouter";

export default function Footer() {
  const siteStructure = [
    {
      section: "Học tập (Learning)",
      links: [
        { name: "Phase 1: 5 Phương pháp", path: "/learning/phase-1" },
        { name: "Phase 2: Framework", path: "/learning/phase-2" },
        { name: "Phase 3: Thị trường", path: "/learning/phase-3" },
        { name: "Kiến thức & Kỹ năng", path: "/learning/knowledge-skills" },
      ]
    },
    {
      section: "Công cụ (Tools)",
      links: [
        { name: "Máy tính HITS", path: "/tools/calculator" },
        { name: "Tổng quan HITS", path: "/tools/overview" },
      ]
    },
    {
      section: "Tài liệu (Resources)",
      links: [
        { name: "Tài liệu GitBook", path: "/resources/gitbook" },
        { name: "Danh sách kiểm tra Hệ thống", path: "/resources/checklist" },
      ]
    }
  ];

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-16">
      <div className="container mx-auto px-4 py-12">
        {/* Sitemap */}
        <div className="mb-12">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">📍 Sitemap - Bản đồ Trang Web</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {siteStructure.map((section, idx) => (
              <div key={idx}>
                <h4 className="font-semibold text-slate-900 dark:text-white mb-3">{section.section}</h4>
                <ul className="space-y-2">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <Link href={link.path} className="text-sm text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
                        → {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="mb-12 pb-12 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">📊 Thống kê Trang Web</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">8</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Trang chính</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">5</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Phương pháp</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">1</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Công cụ</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">97</p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Mục kiểm tra</p>
            </div>
          </div>
        </div>

        {/* Footer Info */}
        <div className="text-center text-sm text-slate-600 dark:text-slate-400">
          <p>© 2024 Nghiên cứu Phương pháp Giao dịch & Khung HITS. Bảo lưu mọi quyền.</p>
          <p className="mt-2">Phiên bản: 2.0 | Cập nhật: 2024-10-21</p>
        </div>
      </div>
    </footer>
  );
}

