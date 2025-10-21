import { useState } from 'react';
import { ChevronRight, BookOpen, FileText } from 'lucide-react';
import MainLayout from '@/components/MainLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Footer from '@/components/Footer';

export default function Documentation() {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (id: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const sections = [
    {
      id: 'intro',
      title: 'Introduction',
      icon: '📖',
      subsections: [
        { title: 'About HITS', href: '#' },
        { title: 'Why HITS', href: '#' },
        { title: 'Quick Start Guide', href: '#' }
      ]
    },
    {
      id: 'phase1',
      title: 'Phase 1: Trading Methods',
      icon: '📊',
      subsections: [
        { title: 'Wyckoff Method', href: '#' },
        { title: 'Dow Theory', href: '#' },
        { title: 'Gann Theory', href: '#' },
        { title: 'Elliott Wave', href: '#' },
        { title: 'Merrill Analysis', href: '#' }
      ]
    },
    {
      id: 'phase2',
      title: 'Phase 2: Framework',
      icon: '🔧',
      subsections: [
        { title: 'Signal Score System', href: '#' },
        { title: 'Risk Management', href: '#' },
        { title: 'Entry & Exit Strategy', href: '#' },
        { title: 'Trading Process (10 Steps)', href: '#' }
      ]
    },
    {
      id: 'phase3',
      title: 'Phase 3: Market Analysis',
      icon: '💹',
      subsections: [
        { title: 'Cryptocurrency Market', href: '#' },
        { title: 'Forex Market', href: '#' },
        { title: 'Stock Market', href: '#' },
        { title: 'Commodities Market', href: '#' }
      ]
    },
    {
      id: 'phase4',
      title: 'Phase 4: Backtesting',
      icon: '📈',
      subsections: [
        { title: 'Backtesting Methodology', href: '#' },
        { title: 'Results & Analysis', href: '#' },
        { title: 'Optimization Techniques', href: '#' }
      ]
    },
    {
      id: 'knowledge',
      title: 'Knowledge & Skills',
      icon: '🎓',
      subsections: [
        { title: '5 Trading Methods', href: '#' },
        { title: 'Framework Integration', href: '#' },
        { title: 'Risk Management', href: '#' },
        { title: 'Backtesting & Optimization', href: '#' },
        { title: 'Trading Psychology', href: '#' }
      ]
    },
    {
      id: 'references',
      title: 'References',
      icon: '📚',
      subsections: [
        { title: 'Books & Authors', href: '#' },
        { title: 'Online Resources', href: '#' },
        { title: 'Tools & Software', href: '#' }
      ]
    }
  ];

  return (
    <MainLayout currentSection="documentation">
      <div className="p-6 space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            📚 Documentation
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            Comprehensive knowledge base for HITS Framework research and development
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
                      href={subsection.href}
                      className="flex items-center gap-2 p-3 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                    >
                      <FileText size={16} className="text-blue-500" />
                      <span className="font-medium">{subsection.title}</span>
                    </a>
                  ))}
                </CardContent>
              )}
            </Card>
          ))}
        </div>

        {/* Quick Stats */}
        <Card className="border-slate-200 dark:border-slate-800 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardHeader>
            <CardTitle className="text-lg">📊 Documentation Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">7</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Main Sections</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">30+</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Pages</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">5</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Trading Methods</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">4</div>
                <div className="text-sm text-slate-600 dark:text-slate-400">Markets</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </MainLayout>
  );
}

