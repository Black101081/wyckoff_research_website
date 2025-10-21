import { useEffect, useState } from 'react';
import { trpc } from '@/lib/trpc';
import MainLayout from '@/components/MainLayout';
import { BookOpen, Loader } from 'lucide-react';

interface ContentPage {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  content: string | null;
  category: string | null;
  order: number | null;
  published?: boolean | null;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

export default function Documentation() {
  const [pages, setPages] = useState<ContentPage[]>([]);
  const [selectedPage, setSelectedPage] = useState<ContentPage | null>(null);
  const [loading, setLoading] = useState(true);

  const { data: allPages = [], isLoading } = trpc.content.getAllPages.useQuery();

  useEffect(() => {
    if (allPages.length > 0 && !selectedPage) {
      setPages(allPages);
      setSelectedPage(allPages[0]);
    }
  }, [allPages, selectedPage]);

  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading]);

  const categories = Array.from(new Set((pages.length > 0 ? pages : allPages).map(p => p.category || '')));

  if (loading) {
    return (
      <MainLayout currentSection="documentation">
        <div className="flex items-center justify-center min-h-screen">
          <Loader className="animate-spin" size={32} />
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout currentSection="documentation">
      <div className="flex h-full">
        {/* Sidebar */}
        <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 overflow-y-auto">
          <div className="p-4">
            <h2 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <BookOpen size={20} />
              Tài liệu
            </h2>
            
            {categories.map(category => (
              <div key={category} className="mb-4">
                <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400 px-2 py-1">
                  {category}
                </h3>
                {(pages.length > 0 ? pages : allPages)
                  .filter(p => p.category === category)
                  .sort((a, b) => (a.order || 0) - (b.order || 0))
                  .map(page => (
                    <button
                      key={page.id}
                      onClick={() => setSelectedPage(page)}
                      className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                        selectedPage?.id === page.id
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                          : 'text-slate-700 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {page.title}
                    </button>
                  ))}
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {selectedPage ? (
            <article className="max-w-4xl mx-auto">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                {selectedPage.title}
              </h1>
              {selectedPage.description && (
                <p className="text-slate-600 dark:text-slate-400 mb-6">
                  {selectedPage.description}
                </p>
              )}
              <div className="mt-8 text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                {selectedPage.content}
              </div>
            </article>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-slate-600 dark:text-slate-400">
                Chọn một tài liệu để bắt đầu đọc
              </p>
            </div>
          )}
        </main>
      </div>
    </MainLayout>
  );
}

