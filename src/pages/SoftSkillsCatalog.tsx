import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CATALOG_COURSES } from '../data/allCourses';
import { BookOpen, Search, Filter, Sparkles, Tag, CheckCircle2, X } from 'lucide-react';

type AgeTrack = '13-15' | '16-18' | '19-22' | '23-25';

function courseSupportsAgeTrack(course: (typeof CATALOG_COURSES)[number], age: AgeTrack): boolean {
  // Phase 1/2 are explicitly designed for the full 13–25 learner range.
  if (course.category.startsWith('Phase 1') || course.category.startsWith('Phase 2')) return true;
  const audience = course.target_audience_level || '';
  if (audience.startsWith('Intermediate')) return age === '16-18' || age === '19-22';
  if (audience.startsWith('Graduate')) return age === '23-25';
  return false;
}

export default function SoftSkillsCatalog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [softSkillFilter, setSoftSkillFilter] = useState<'all' | 'soft' | 'functional'>('all');
  const [ageTrackFilter, setAgeTrackFilter] = useState<'all' | '13-15' | '16-18' | '19-22' | '23-25'>('all');
  const [sortBy, setSortBy] = useState<'title' | 'lessons' | 'category'>('title');

  // Extract unique categories sorted alphabetically
  const categories = useMemo(() => {
    const set = new Set<string>();
    CATALOG_COURSES.forEach(c => set.add(c.category));
    return ['All', ...Array.from(set).sort()];
  }, []);

  // Filter and sort courses dynamically and strictly
  const filteredCourses = useMemo(() => {
    return CATALOG_COURSES.filter(course => {
      // 1. Search Query
      const matchesSearch = !searchQuery.trim() || 
        course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (course.publisher && course.publisher.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (course.content_developer && course.content_developer.toLowerCase().includes(searchQuery.toLowerCase()));

      // 2. Strict Category Filter
      const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;

      // 3. Soft Skill vs Functional Filter
      const matchesSoftSkill = 
        softSkillFilter === 'all' ? true :
        softSkillFilter === 'soft' ? course.is_soft_skill :
        !course.is_soft_skill;

      // 4. Age-stage fit. Unknown legacy audience metadata is not guessed into an age band.
      const matchesAge = ageTrackFilter === 'all' || courseSupportsAgeTrack(course, ageTrackFilter);

      return matchesSearch && matchesCategory && matchesSoftSkill && matchesAge;
    }).sort((a, b) => {
      if (sortBy === 'lessons') return b.lessons - a.lessons;
      if (sortBy === 'category') return a.category.localeCompare(b.category);
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return 0;
    });
  }, [searchQuery, selectedCategory, softSkillFilter, ageTrackFilter, sortBy]);

  const totalSoftSkillsCount = useMemo(() => CATALOG_COURSES.filter(c => c.is_soft_skill).length, []);

  const resetAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSoftSkillFilter('all');
    setAgeTrackFilter('all');
    setSortBy('title');
  };

  return (
    <div className="min-h-screen bg-parchment p-3 sm:p-5 font-nunito relative overflow-hidden">
      {/* Subtle Ambient Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-moss/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-ember/5 rounded-full blur-3xl pointer-events-none translate-y-1/2 -translate-x-1/3"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-3 sm:space-y-4">
        
        {/* Streamlined Compact Header */}
        <div className="bg-white p-3 rounded-xl border border-linden/80 shadow-2xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="bg-moss/10 p-2 rounded-lg text-moss border border-moss/20 shrink-0">
              <BookOpen size={20} />
            </div>
            <div>
              <h1 className="font-caveat text-2xl sm:text-3xl text-pine font-bold leading-tight flex items-center gap-2">
                Course & Soft Skills Library
              </h1>
              <p className="text-[11px] sm:text-xs text-pine/70 font-semibold">
                Explore <span className="text-moss font-bold">{CATALOG_COURSES.length} courses</span> including <span className="text-ember font-bold">{totalSoftSkillsCount} soft skills modules</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {(selectedCategory !== 'All' || softSkillFilter !== 'all' || ageTrackFilter !== 'all' || searchQuery) && (
              <button
                onClick={resetAllFilters}
                className="text-xs font-bold text-ember hover:bg-ember/10 px-2.5 py-1 rounded-lg border border-ember/30 transition-all flex items-center gap-1 cursor-pointer"
              >
                <X size={13} /> Reset Filters
              </button>
            )}
            <span className="text-xs font-extrabold bg-moss/15 text-pine px-3 py-1 rounded-lg border border-moss/30">
              {filteredCourses.length} {filteredCourses.length === 1 ? 'Course' : 'Courses'} Shown
            </span>
          </div>
        </div>

        {/* Dense Control Dashboard Panel */}
        <div className="bg-white p-3 rounded-xl border border-linden/80 shadow-2xs space-y-3">
          
          {/* Controls Bar: Search, Type Toggle, Audience & Sort */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center">
            
            {/* Search Box */}
            <div className="md:col-span-4 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-moss" size={15} />
              <input
                type="text"
                aria-label="Search courses, skills, or topics"
                placeholder="Search courses, skills, or topics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-7 py-1.5 rounded-lg bg-parchment/70 border border-linden focus:border-moss focus:outline-none font-medium text-xs text-pine placeholder-pine/50"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-pine/60 hover:text-pine"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Soft Skills vs Technical Type Tabs */}
            <div className="md:col-span-4 flex items-center gap-1 bg-parchment p-1 rounded-lg border border-linden justify-center">
              <button
                onClick={() => setSoftSkillFilter('all')}
                className={`flex-1 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer text-center truncate ${
                  softSkillFilter === 'all' ? 'bg-moss text-white shadow-2xs' : 'text-pine hover:bg-linden/40'
                }`}
              >
                All ({CATALOG_COURSES.length})
              </button>
              <button
                onClick={() => setSoftSkillFilter('soft')}
                className={`flex-1 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer text-center truncate ${
                  softSkillFilter === 'soft' ? 'bg-ember text-white shadow-2xs' : 'text-pine hover:bg-linden/40'
                }`}
              >
                🌱 Soft Skills ({totalSoftSkillsCount})
              </button>
              <button
                onClick={() => setSoftSkillFilter('functional')}
                className={`flex-1 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer text-center truncate ${
                  softSkillFilter === 'functional' ? 'bg-pine text-white shadow-2xs' : 'text-pine hover:bg-linden/40'
                }`}
              >
                ⚙️ Technical ({CATALOG_COURSES.length - totalSoftSkillsCount})
              </button>
            </div>

            {/* Target Audience Dropdown */}
            <div className="md:col-span-2">
              <select
                aria-label="Filter courses by learner age stage"
                value={ageTrackFilter}
                onChange={(e) => setAgeTrackFilter(e.target.value as typeof ageTrackFilter)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-parchment border border-linden text-pine font-bold text-xs focus:outline-none focus:border-moss cursor-pointer truncate"
              >
                <option value="all">🎓 All age tracks</option>
                <option value="13-15">Foundation · 13–15</option>
                <option value="16-18">Launch · 16–18</option>
                <option value="19-22">Campus to Career · 19–22</option>
                <option value="23-25">Pro-Edge · 23–25</option>
              </select>
            </div>

            {/* Sort Dropdown */}
            <div className="md:col-span-2 flex items-center gap-1.5">
              <Filter size={14} className="text-moss shrink-0 hidden sm:inline" />
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded-lg bg-parchment border border-linden text-pine font-bold text-xs focus:outline-none focus:border-moss cursor-pointer"
              >
                <option value="title">Sort: A-Z</option>
                <option value="lessons">Sort: Most Lessons</option>
                <option value="category">Sort: Category</option>
              </select>
            </div>
          </div>

          {/* Compact Category Filtering Pills Strip */}
          <div className="border-t border-linden/60 pt-2 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-moss">
              <span className="flex items-center gap-1">
                <Tag size={13} /> Browse by topic
              </span>
              {selectedCategory !== 'All' && (
                <span className="text-pine/80 font-bold lowercase normal-case">
                  Showing strictly: <strong className="text-moss">{selectedCategory}</strong>
                </span>
              )}
            </div>

            <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 pr-1 scrollbar-thin">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                const count = cat === 'All' 
                  ? CATALOG_COURSES.length 
                  : CATALOG_COURSES.filter(c => c.category === cat).length;

                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border shrink-0 flex items-center gap-1 ${
                      isSelected
                        ? 'bg-pine text-white border-pine shadow-2xs'
                        : 'bg-parchment/60 hover:bg-linden/40 text-pine border-linden hover:border-moss'
                    }`}
                  >
                    <span>{cat}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-black ${
                      isSelected ? 'bg-white/25 text-white' : 'bg-linden/60 text-pine'
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Phase 2 Highlight Strip */}
        {selectedCategory !== 'Phase 2 · AI-Era Growth & Market Skills (13-25)' && !searchQuery && (
          <div className="bg-gradient-to-r from-amber-50 via-white to-moss/10 border border-amber-300 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-amber-600 text-white text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider">Phase 2 · New</span>
              <div>
                <p className="text-sm font-extrabold text-pine">AI-Era Growth & Market Skills (13–25) — Next Shelf</p>
                <p className="text-[11px] text-pine/70 font-medium">8-course shelf: Emotional Intelligence, Sales & Negotiation, Entrepreneurship, Digital Marketing, Data Literacy, Leadership, Digital Safety, Career Strategy.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => { setSelectedCategory('Phase 2 · AI-Era Growth & Market Skills (13-25)'); setSoftSkillFilter('all'); setAgeTrackFilter('all'); }}
              className="px-3 py-1.5 bg-amber-700 text-white text-xs font-bold rounded-lg hover:bg-amber-800 transition-colors cursor-pointer shrink-0"
            >
              Open Phase 2 (8 Courses)
            </button>
          </div>
        )}

        {/* Phase 1 Highlight Strip */}
        {selectedCategory !== 'Phase 1 · AI-Era Core Skills (13-25)' && !searchQuery && (
          <div className="bg-gradient-to-r from-moss/10 via-white to-ember/10 border border-moss/30 rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-moss text-white text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider">Phase 1</span>
              <div>
                <p className="text-sm font-extrabold text-pine">AI-Era Core Skills (13–25) — Bhara Dukan Shelf</p>
                <p className="text-[11px] text-pine/70 font-medium">8 complete, research-based courses: AI Literacy, Critical Thinking, Communication, Writing, Career, Money, Confidence, Time & Energy.</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => { setSelectedCategory('Phase 1 · AI-Era Core Skills (13-25)'); setSoftSkillFilter('all'); setAgeTrackFilter('all'); }}
              className="px-3 py-1.5 bg-pine text-white text-xs font-bold rounded-lg hover:bg-moss transition-colors cursor-pointer shrink-0"
            >
              Open Phase 1 (8 Courses)
            </button>
          </div>
        )}

        {/* Optimized High-Density Course Cards Grid */}
        {filteredCourses.length === 0 ? (
          <div className="bg-white p-8 sm:p-12 rounded-xl text-center border border-linden shadow-2xs space-y-3 font-nunito">
            <div className="text-5xl">🔍</div>
            <h3 className="font-caveat text-3xl font-bold text-pine">No matching courses found</h3>
            <p className="text-xs text-pine/70 max-w-md mx-auto font-medium">
              No courses match those filters. Try a different age stage or topic, or clear the filters to see the full library.
            </p>
            <button
              onClick={resetAllFilters}
              className="px-5 py-2 bg-moss text-white font-bold text-xs rounded-lg shadow-2xs hover:bg-pine transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3 sm:gap-3.5">
            <AnimatePresence mode="popLayout">
              {filteredCourses.map((course, i) => (
                <motion.div
                  key={course.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.15, delay: Math.min(i * 0.02, 0.2) }}
                >
                  <Link to={`/soft-skills/${course.id}`} className="block h-full group">
                    <div className="bg-white rounded-xl p-3.5 shadow-2xs border border-linden hover:border-moss hover:shadow-md transition-all cursor-pointer h-full flex flex-col justify-between relative overflow-hidden">
                      
                      {/* Left Subtle Accent Line */}
                      <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors ${
                        course.category.startsWith('Phase 2')
                          ? 'bg-amber-500 group-hover:bg-moss'
                          : course.category.startsWith('Phase 1')
                            ? 'bg-ember group-hover:bg-moss'
                            : course.is_soft_skill ? 'bg-moss group-hover:bg-ember' : 'bg-pine group-hover:bg-moss'
                      }`} />

                      <div className="pl-1.5 space-y-2">
                        {/* Header Badge Row */}
                        <div className="flex items-center justify-between gap-1">
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded border truncate max-w-[150px] ${
                            course.category.startsWith('Phase 2')
                              ? 'bg-amber-50 text-amber-700 border-amber-300'
                              : course.category.startsWith('Phase 1')
                                ? 'bg-moss/10 text-moss border-moss/30'
                                : 'text-pine/80 bg-parchment border-linden/60'
                          }`}>
                            {course.category.startsWith('Phase 2') ? '✨ Phase 2 · Growth & Market' : course.category.startsWith('Phase 1') ? '🚀 Phase 1 · AI-Era Core' : course.category}
                          </span>
                          
                          {course.category.startsWith('Phase 2') ? (
                            <span className="bg-amber-50 text-amber-700 border border-amber-300 text-[9px] font-black px-1.5 py-0.2 rounded uppercase tracking-wider shrink-0">
                              13–25
                            </span>
                          ) : course.category.startsWith('Phase 1') ? (
                            <span className="bg-ember/10 text-ember border border-ember/30 text-[9px] font-black px-1.5 py-0.2 rounded uppercase tracking-wider shrink-0">
                              13–25
                            </span>
                          ) : course.is_soft_skill ? (
                            <span className="bg-moss/15 text-moss border border-moss/30 text-[9px] font-black px-1.5 py-0.2 rounded uppercase tracking-wider shrink-0">
                              🌱 Soft Skill
                            </span>
                          ) : (
                            <span className="bg-pine/10 text-pine border border-pine/20 text-[9px] font-black px-1.5 py-0.2 rounded uppercase tracking-wider shrink-0">
                              ⚙️ Technical
                            </span>
                          )}
                        </div>

                        {/* Icon & Course Title */}
                        <div className="flex items-start gap-2.5 pt-0.5">
                          <div className="text-2xl bg-parchment/70 w-9 h-9 flex items-center justify-center rounded-lg border border-linden shrink-0 group-hover:scale-105 transition-transform">
                            {course.icon}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-caveat text-xl text-pine font-bold leading-snug group-hover:text-moss transition-colors line-clamp-2">
                              {course.title}
                            </h3>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-pine/80 font-medium text-xs leading-relaxed line-clamp-2">
                          {course.description}
                        </p>
                      </div>

                      {/* Footer Info Row */}
                      <div className="pl-1.5 pt-2.5 mt-2 border-t border-linden/60 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold text-pine">
                          <span className="flex items-center gap-1 text-moss">
                            <Sparkles size={12} /> {course.level}
                          </span>
                          <span className="flex items-center gap-1 text-pine/70">
                            <BookOpen size={12} /> {course.lessons} Modules
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-xs pt-0.5">
                          <span className="text-[10px] font-extrabold text-pine/60 truncate max-w-[120px]">
                            {course.publisher || course.target_audience_level?.split('/')[0] || 'Verdara'}
                          </span>

                          <span className="text-[11px] font-bold bg-moss/10 group-hover:bg-moss text-pine group-hover:text-white px-2.5 py-0.5 rounded-lg border border-moss/30 transition-all flex items-center gap-1">
                            Explore <CheckCircle2 size={11} />
                          </span>
                        </div>
                      </div>

                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}

      </div>
    </div>
  );
}
