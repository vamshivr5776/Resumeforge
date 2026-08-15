import React, { useState, useMemo } from 'react';
import { ResumeProfile, TemplateCatalogItem, TemplateCategory, ResumeTemplateType } from '../../types/resume';
import { TEMPLATE_CATALOG, TEMPLATE_CATEGORIES } from '../../data/templateCatalog';
import {
  X,
  Search,
  Sparkles,
  Check,
  Briefcase,
  Code2,
  TrendingUp,
  Palette,
  HeartPulse,
  GraduationCap,
  Scale,
  Target,
  CheckCheck,
  Rocket,
  Globe,
  Layers,
  ShieldCheck,
  Eye,
  SlidersHorizontal,
  ArrowRight,
  Filter,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  resume: ResumeProfile;
  onSelectTemplate: (template: TemplateCatalogItem) => void;
}

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Briefcase,
  Code2,
  TrendingUp,
  Palette,
  HeartPulse,
  GraduationCap,
  Scale,
  Target,
  CheckCheck,
  Rocket,
  Globe,
  Layers,
};

export const TemplateGalleryModal: React.FC<Props> = ({
  isOpen,
  onClose,
  resume,
  onSelectTemplate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [layoutFilter, setLayoutFilter] = useState<string>('ALL');
  const [atsFilterOnly, setAtsFilterOnly] = useState(false);
  const [previewTemplate, setPreviewTemplate] = useState<TemplateCatalogItem | null>(null);

  const filteredTemplates = useMemo(() => {
    return TEMPLATE_CATALOG.filter((item) => {
      // Category match
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) {
        return false;
      }
      // Layout match
      if (layoutFilter !== 'ALL' && item.layout !== layoutFilter) {
        return false;
      }
      // ATS 100% filter
      if (atsFilterOnly && item.atsScore !== '100%') {
        return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        const matchesTag = item.tagline.toLowerCase().includes(query);
        const matchesBadge = item.badge?.toLowerCase().includes(query);
        const matchesLayout = item.layout.toLowerCase().includes(query);
        return matchesName || matchesCat || matchesTag || matchesBadge || matchesLayout;
      }
      return true;
    });
  }, [selectedCategory, layoutFilter, atsFilterOnly, searchQuery]);

  // Group filtered templates by category for structured browsing
  const groupedTemplates = useMemo(() => {
    if (selectedCategory !== 'ALL') {
      return [{ category: selectedCategory as TemplateCategory, templates: filteredTemplates }];
    }
    const map = new Map<TemplateCategory, TemplateCatalogItem[]>();
    filteredTemplates.forEach((item) => {
      const existing = map.get(item.category) || [];
      existing.push(item);
      map.set(item.category, existing);
    });
    return Array.from(map.entries()).map(([category, templates]) => ({
      category,
      templates,
    }));
  }, [selectedCategory, filteredTemplates]);

  if (!isOpen) return null;

  const handleApply = (template: TemplateCatalogItem) => {
    onSelectTemplate(template);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-slate-950/80 backdrop-blur-md overflow-hidden animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-6xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90 backdrop-blur-sm sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-white tracking-tight font-heading">
                  100+ Professional Resume Templates
                </h2>
                <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10.5px] font-bold px-2 py-0.5 rounded-full">
                  {TEMPLATE_CATALOG.length} Curated Styles
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Browse categorized sections by industry, leadership tier, and parser-verified ATS compliance.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition cursor-pointer"
            aria-label="Close template modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="px-5 py-3 border-b border-slate-800 bg-slate-950/60 space-y-3">
          <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search templates (e.g. FAANG, Harvard, CFO, Physician)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-xs"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              {/* Layout Dropdown */}
              <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1 text-xs">
                <Filter className="w-3.5 h-3.5 text-slate-400" />
                <select
                  value={layoutFilter}
                  onChange={(e) => setLayoutFilter(e.target.value)}
                  className="bg-transparent text-slate-200 text-xs font-semibold focus:outline-none cursor-pointer"
                >
                  <option value="ALL" className="bg-slate-900 text-white">All Layouts</option>
                  <option value="MODERN" className="bg-slate-900 text-white">Modern Clean</option>
                  <option value="EXECUTIVE" className="bg-slate-900 text-white">Executive Serif</option>
                  <option value="TECHNICAL" className="bg-slate-900 text-white">Technical Monospace</option>
                  <option value="MINIMAL" className="bg-slate-900 text-white">Minimalist Pure ATS</option>
                  <option value="SIDEBAR" className="bg-slate-900 text-white">Two-Column Sidebar</option>
                  <option value="SWISS" className="bg-slate-900 text-white">Swiss Precision Grid</option>
                  <option value="COMPACT" className="bg-slate-900 text-white">Compact 1-Page</option>
                  <option value="ELEGANT" className="bg-slate-900 text-white">Editorial Luxury</option>
                  <option value="ACADEMIC" className="bg-slate-900 text-white">Academic Vitae</option>
                </select>
              </div>

              {/* 100% ATS toggle pill */}
              <button
                type="button"
                onClick={() => setAtsFilterOnly((prev) => !prev)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                  atsFilterOnly
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm shadow-emerald-500/20'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% ATS Verified Only</span>
              </button>
            </div>
          </div>

          {/* Category Sections Pills Carousel */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition cursor-pointer border ${
                selectedCategory === 'ALL'
                  ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <span>All Sections</span>
              <span className="bg-black/20 text-[10px] px-1.5 py-0.2 rounded-full">
                {TEMPLATE_CATALOG.length}
              </span>
            </button>

            {TEMPLATE_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.icon] || Layers;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition cursor-pointer border ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-indigo-400'}`} />
                  <span>{cat.label}</span>
                  <span className="bg-black/20 text-[10px] px-1.5 py-0.2 rounded-full">
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Templates Grid Content Viewport */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-8">
          {groupedTemplates.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-white">No matching templates found</h3>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                Try adjusting your search keywords or resetting category filters to view all 100+ resume styles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('ALL');
                  setLayoutFilter('ALL');
                  setAtsFilterOnly(false);
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            groupedTemplates.map(({ category, templates }) => {
              const catMeta = TEMPLATE_CATEGORIES.find((c) => c.id === category);
              const CatIcon = catMeta?.icon ? CATEGORY_ICONS[catMeta.icon] : Layers;

              return (
                <div key={category} className="space-y-4">
                  {/* Category Header Section */}
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                    <div className="flex items-center gap-2.5">
                      {CatIcon && (
                        <div className="w-7 h-7 rounded-lg bg-indigo-950/60 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                          <CatIcon className="w-4 h-4" />
                        </div>
                      )}
                      <div>
                        <h3 className="text-sm font-bold text-white flex items-center gap-2">
                          <span>{category}</span>
                          <span className="text-[11px] font-normal text-slate-400">
                            ({templates.length} templates)
                          </span>
                        </h3>
                        {catMeta?.description && (
                          <p className="text-[11.5px] text-slate-400">{catMeta.description}</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Template Cards Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {templates.map((template) => {
                      const isCurrent =
                        (resume.templateId && resume.templateId === template.id) ||
                        (!resume.templateId && resume.templateType === template.layout);

                      return (
                        <div
                          key={template.id}
                          className={`bg-slate-950/60 border rounded-2xl p-4 flex flex-col justify-between gap-3 transition-all hover:border-slate-700 hover:shadow-lg group ${
                            isCurrent
                              ? 'border-indigo-500/80 bg-indigo-950/20 shadow-indigo-500/10'
                              : 'border-slate-800/90'
                          }`}
                        >
                          {/* Top Info & Mockup Header */}
                          <div className="space-y-3">
                            <div className="flex items-start justify-between gap-2">
                              <div className="space-y-0.5">
                                <h4 className="text-sm font-bold text-white group-hover:text-indigo-300 transition-colors">
                                  {template.name}
                                </h4>
                                <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                                  <span className="font-medium text-slate-300">{template.layout}</span>
                                  <span>•</span>
                                  <span className="capitalize">{template.fontFamily} Font</span>
                                </div>
                              </div>

                              {/* Badges */}
                              <div className="flex flex-col items-end gap-1 shrink-0">
                                {template.badge && (
                                  <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                                    {template.badge}
                                  </span>
                                )}
                                <span className="bg-emerald-950/50 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-1.5 py-0.2 rounded">
                                  ATS {template.atsScore}
                                </span>
                              </div>
                            </div>

                            {/* Mini Mockup Visual Preview */}
                            <div className="w-full h-24 bg-white rounded-xl p-2.5 flex flex-col justify-between overflow-hidden shadow-inner border border-slate-300/40 relative select-none">
                              {/* Accent Top Bar */}
                              <div
                                className="h-1 w-full rounded-full"
                                style={{ backgroundColor: template.accentColor }}
                              />

                              {/* Fake Resume Lines */}
                              <div className="space-y-1.5 my-auto">
                                <div className="flex items-center justify-between">
                                  <div
                                    className="h-2 rounded font-bold"
                                    style={{
                                      width: template.headerStyle === 'centered' ? '40%' : '55%',
                                      margin: template.headerStyle === 'centered' ? '0 auto' : '0',
                                      backgroundColor: template.accentColor,
                                    }}
                                  />
                                </div>
                                <div className="h-1 bg-slate-200 rounded w-full" />
                                <div className="grid grid-cols-3 gap-1">
                                  <div className="h-1 bg-slate-200 rounded col-span-2" />
                                  <div className="h-1 bg-slate-200 rounded col-span-1" />
                                </div>
                                <div className="grid grid-cols-4 gap-1">
                                  <div className="h-1 bg-slate-300 rounded col-span-1" />
                                  <div className="h-1 bg-slate-200 rounded col-span-3" />
                                </div>
                              </div>

                              {/* Footer tag */}
                              <div className="flex items-center justify-between text-[8.5px] text-slate-400 font-mono">
                                <span>{template.spacing} density</span>
                                <span>{template.dividerStyle} divider</span>
                              </div>
                            </div>

                            <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                              {template.tagline}
                            </p>
                          </div>

                          {/* Action Button */}
                          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                              <span
                                className="w-3 h-3 rounded-full border border-slate-600 shrink-0"
                                style={{ backgroundColor: template.accentColor }}
                              />
                              <span className="font-mono text-[10px]">{template.accentColor}</span>
                            </div>

                            {isCurrent ? (
                              <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-xl border border-emerald-500/30">
                                <Check className="w-3.5 h-3.5" /> Active
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleApply(template)}
                                className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-xl shadow-md shadow-indigo-600/20 transition active:scale-95 cursor-pointer"
                              >
                                <span>Apply</span>
                                <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 border-t border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>
              All 100+ templates automatically dynamically map to your existing profile data with 0 data loss.
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-medium transition cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
