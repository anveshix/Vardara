import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, BookOpen, Layers, CheckSquare, HelpCircle, Presentation, MessageSquare, Heart, Crown, Handshake, Workflow, FileSpreadsheet, Calendar } from 'lucide-react';
import GrowthScene from '../components/dashboard/GrowthScene';

export default function LandingPage() {
  return (
    <div className="w-full min-h-[calc(100vh-52px)] flex flex-col justify-start relative z-10 bg-[#F9F7F1] px-3 sm:px-6 lg:px-8 py-3 sm:py-5">
      
      {/* Background Texture & Decorative Leaf Hints */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] mix-blend-multiply"></div>
      <img src="https://api.iconify.design/ph:leaf-light.svg?color=%2352B788" alt="" className="absolute top-4 right-10 w-10 h-10 opacity-20 transform rotate-45 pointer-events-none" />
      <img src="https://api.iconify.design/ph:leaf-light.svg?color=%2352B788" alt="" className="absolute bottom-10 left-6 w-12 h-12 opacity-20 transform -rotate-12 pointer-events-none" />

      {/* Main Single-Screen Grid Container */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center">
        
        {/* Compact Hero Header */}
        <div className="text-center mb-3 sm:mb-4">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-caveat text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-pine font-bold leading-tight tracking-tight mb-0.5"
          >
            Your Mind, Sprouting
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xs sm:text-sm text-pine/80 font-semibold max-w-xl mx-auto tracking-wide"
          >
            Nurture creativity, organize knowledge, and master essential soft skills.
          </motion.p>
        </div>

        {/* 2-Column Balanced Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 md:gap-5 items-stretch">
          
          {/* Left Column: Interactive Seed-Sprout-Bloom Growth Scene & Primary CTA */}
          <div className="lg:col-span-4 flex flex-col items-center justify-between bg-white/70 p-3.5 sm:p-4 rounded-2xl border border-linden/80 shadow-2xs backdrop-blur-xs">
            <div className="w-full my-auto">
              <GrowthScene />
            </div>

            <div className="w-full space-y-2 mt-2">
              <Link to="/create" className="w-full block">
                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-ember hover:bg-ember/90 text-white px-5 py-2.5 rounded-xl text-lg font-caveat font-bold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Start Studio Session</span>
                  <ArrowRight size={16} />
                </motion.button>
              </Link>

              <Link to="/soft-skills" className="w-full justify-center text-[11px] font-bold text-pine hover:text-moss flex items-center gap-1 transition-colors">
                <Sparkles size={13} className="text-moss" />
                <span>Explore 60+ Soft Skill Modules</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Compact Grid of Tools & Soft Skills */}
          <div className="lg:col-span-8 flex flex-col justify-center space-y-3">
            <div className="flex items-center justify-between px-0.5">
              <h2 className="font-caveat text-xl sm:text-2xl text-pine font-bold tracking-tight">Creativity & Soft Skill Kit</h2>
              <span className="text-[10px] font-bold text-moss bg-moss/10 px-2 py-0.5 rounded-full border border-moss/20">
                Compact View
              </span>
            </div>

            {/* Group 1: Learning Tools */}
            <div className="space-y-1">
              <div className="flex items-center gap-1 px-0.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-pine/80 flex items-center gap-1">
                  🛠️ Learning Tools
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-2.5">
                {/* Tool 1: Notes Studio */}
                <Link to="/create" className="group">
                  <div className="bg-pine rounded-xl p-2.5 sm:p-3 text-white shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border border-pine-light/30 flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <BookOpen size={16} className="text-moss" />
                      <span className="text-[8px] bg-white/20 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Tool</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight group-hover:text-wheat transition-colors">Notes Studio</h3>
                      <p className="text-[10px] text-white/70 line-clamp-1">Structured & clear</p>
                    </div>
                  </div>
                </Link>

                {/* Tool 2: Mind Map */}
                <Link to="/create" className="group">
                  <div className="bg-moss rounded-xl p-2.5 sm:p-3 text-white shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border border-moss-light/30 flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <Layers size={16} className="text-wheat" />
                      <span className="text-[8px] bg-white/20 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Tool</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight group-hover:text-wheat transition-colors">Mind Map</h3>
                      <p className="text-[10px] text-white/70 line-clamp-1">Visual concept trees</p>
                    </div>
                  </div>
                </Link>

                {/* Tool 3: Flash Cards */}
                <Link to="/create" className="group">
                  <div className="bg-wheat rounded-xl p-2.5 sm:p-3 text-pine shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border border-wheat-light/50 flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <CheckSquare size={16} className="text-pine" />
                      <span className="text-[8px] bg-pine/10 text-pine px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Tool</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-pine leading-tight group-hover:text-ember transition-colors">Flash Cards</h3>
                      <p className="text-[10px] text-pine/70 line-clamp-1">Spaced repetition</p>
                    </div>
                  </div>
                </Link>

                {/* Tool 4: Slide Decks */}
                <Link to="/create" className="group">
                  <div className="bg-depth rounded-xl p-2.5 sm:p-3 text-white shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border border-depth-light/30 flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <Presentation size={16} className="text-linden" />
                      <span className="text-[8px] bg-white/20 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Tool</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight group-hover:text-wheat transition-colors">Slide Decks</h3>
                      <p className="text-[10px] text-white/70 line-clamp-1">Visual presentations</p>
                    </div>
                  </div>
                </Link>

                {/* Tool 5: Blueprint Generator */}
                <Link to="/create" className="group">
                  <div className="bg-[#3B3A82] rounded-xl p-2.5 sm:p-3 text-white shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border border-indigo-400/30 flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <Workflow size={16} className="text-indigo-200" />
                      <span className="text-[8px] bg-white/20 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Tool</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight group-hover:text-wheat transition-colors">Blueprint Generator</h3>
                      <p className="text-[10px] text-white/80 line-clamp-1">Instant visual blueprints</p>
                    </div>
                  </div>
                </Link>

                {/* Tool 6: Interactive Quiz */}
                <Link to="/create" className="group">
                  <div className="bg-ember rounded-xl p-2.5 sm:p-3 text-white shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border border-ember-light/30 flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <HelpCircle size={16} className="text-wheat" />
                      <span className="text-[8px] bg-white/20 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Tool</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight group-hover:text-wheat transition-colors">Interactive Quiz</h3>
                      <p className="text-[10px] text-white/70 line-clamp-1">Test retention</p>
                    </div>
                  </div>
                </Link>

                {/* Tool 7: Worksheet Generator */}
                <Link to="/create" className="group">
                  <div className="bg-[#2D6A4F] rounded-xl p-2.5 sm:p-3 text-white shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border border-emerald-400/30 flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <FileSpreadsheet size={16} className="text-emerald-200" />
                      <span className="text-[8px] bg-white/20 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Tool</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight group-hover:text-wheat transition-colors">Worksheet Lab</h3>
                      <p className="text-[10px] text-white/80 line-clamp-1">Printable practice sheets</p>
                    </div>
                  </div>
                </Link>

                {/* Tool 8: Masterclass Lesson Planner */}
                <Link to="/create" className="group">
                  <div className="bg-[#7F4F24] rounded-xl p-2.5 sm:p-3 text-white shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border border-amber-400/30 flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <Calendar size={16} className="text-amber-200" />
                      <span className="text-[8px] bg-white/20 text-white px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Tool</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-white leading-tight group-hover:text-wheat transition-colors">Lesson Planner</h3>
                      <p className="text-[10px] text-white/80 line-clamp-1">5E pedagogical plans</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* Group 2: Core Soft Skills */}
            <div className="space-y-1">
              <div className="flex items-center gap-1 px-0.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-moss flex items-center gap-1">
                  🌱 Core Soft Skills
                </span>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-2.5">
                {/* Skill 1: Communication */}
                <Link to="/soft-skills/communication-mastery" className="group">
                  <div className="bg-white rounded-xl p-2.5 sm:p-3 text-pine shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border-2 border-moss/40 hover:border-moss flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <MessageSquare size={16} className="text-moss" />
                      <span className="text-[8px] bg-moss/15 text-moss px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Skill</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-pine leading-tight group-hover:text-moss transition-colors">Communication</h3>
                      <p className="text-[10px] text-pine/70 line-clamp-1">Active listening & voice</p>
                    </div>
                  </div>
                </Link>

                {/* Skill 2: Emotional EQ */}
                <Link to="/soft-skills/emotional-intelligence" className="group">
                  <div className="bg-white rounded-xl p-2.5 sm:p-3 text-pine shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border-2 border-ember/40 hover:border-ember flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <Heart size={16} className="text-ember" />
                      <span className="text-[8px] bg-ember/15 text-ember px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Skill</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-pine leading-tight group-hover:text-ember transition-colors">Emotional EQ</h3>
                      <p className="text-[10px] text-pine/70 line-clamp-1">Self-regulation & empathy</p>
                    </div>
                  </div>
                </Link>

                {/* Skill 3: Leadership */}
                <Link to="/soft-skills/situational-leadership" className="group">
                  <div className="bg-white rounded-xl p-2.5 sm:p-3 text-pine shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border-2 border-pine/30 hover:border-pine flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <Crown size={16} className="text-pine" />
                      <span className="text-[8px] bg-pine/10 text-pine px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Skill</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-pine leading-tight group-hover:text-moss transition-colors">Leadership</h3>
                      <p className="text-[10px] text-pine/70 line-clamp-1">Adaptive management</p>
                    </div>
                  </div>
                </Link>

                {/* Skill 4: Negotiation */}
                <Link to="/soft-skills/negotiation-skills" className="group">
                  <div className="bg-white rounded-xl p-2.5 sm:p-3 text-pine shadow-2xs hover:shadow-xs transition-all transform hover:-translate-y-0.5 border-2 border-moss/40 hover:border-moss flex flex-col justify-between h-[84px] sm:h-22">
                    <div className="flex items-center justify-between">
                      <Handshake size={16} className="text-moss" />
                      <span className="text-[8px] bg-moss/15 text-moss px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">Skill</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xs sm:text-sm text-pine leading-tight group-hover:text-moss transition-colors">Negotiation</h3>
                      <p className="text-[10px] text-pine/70 line-clamp-1">Win-win alignment</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

