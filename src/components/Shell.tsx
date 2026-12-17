import { ReactNode, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getRandomQuote, EducationalQuote } from '../data/quotes';
import { RefreshCw, Sparkles, BookOpen, GraduationCap, ChevronUp, ChevronDown, Quote, LogIn, LogOut, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const SproutIcon = () => (
  <svg viewBox="0 0 32 32" width="28" height="28" className="mr-2 sprout-sway">
    <ellipse cx="16" cy="28" rx="5" ry="3" fill="#8B6914"/>
    <path d="M16 26 C16 18, 14 12, 10 8" stroke="#52B788" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M16 26 C16 18, 18 12, 22 8" stroke="#52B788" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <ellipse cx="10" cy="8" rx="4" ry="6" fill="#52B788" transform="rotate(-30 10 8)"/>
    <ellipse cx="22" cy="8" rx="4" ry="6" fill="#52B788" transform="rotate(30 22 8)"/>
    <line x1="10" y1="8" x2="13" y2="5" stroke="#1B4332" strokeWidth="0.7"/>
    <line x1="22" y1="8" x2="19" y2="5" stroke="#1B4332" strokeWidth="0.7"/>
  </svg>
);

export default function Shell({ children }: { children: ReactNode }) {
  const [currentQuote, setCurrentQuote] = useState<EducationalQuote>(getRandomQuote);
  const [isRotating, setIsRotating] = useState(false);
  const [isFooterExpanded, setIsFooterExpanded] = useState(false);
  const location = useLocation();
  const { user, authReady, signingIn, signInWithGoogle, signOutUser } = useAuth();

  // Randomize quote on mount / location change or refresh
  useEffect(() => {
    setCurrentQuote(getRandomQuote());
  }, []);

  const handleShuffleQuote = () => {
    setIsRotating(true);
    setTimeout(() => {
      setCurrentQuote(getRandomQuote());
      setIsRotating(false);
    }, 200);
  };

  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col bg-parchment font-nunito relative">
      
      {/* Top Fixed Navigation Bar - Compact & Space-Efficient (46px height) */}
      <nav className="fixed top-0 left-0 right-0 h-[46px] z-50 bg-[#F9F6F1]/95 backdrop-blur-md border-b border-linden/60 shadow-2xs px-3 sm:px-6 flex items-center justify-center">
        <div className="w-full max-w-7xl flex justify-between items-center gap-2">
          <Link to="/" className="flex items-center no-underline group shrink-0">
            <SproutIcon />
            <span className="font-caveat text-xl sm:text-2xl md:text-3xl text-pine font-bold group-hover:text-moss transition-colors tracking-tight">
              Verdara
            </span>
          </Link>
          
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link 
              to="/" 
              className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-xs font-bold transition-all tracking-tight hidden sm:inline-block ${
                isHomePage ? 'bg-moss/15 text-moss border border-moss/30' : 'text-pine hover:text-moss'
              }`}
            >
              Dashboard
            </Link>

            <Link 
              to="/create" 
              className={`px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-bold transition-all tracking-tight flex items-center gap-1 shadow-2xs ${
                location.pathname === '/create'
                  ? 'bg-ember text-white border border-ember shadow-xs'
                  : 'bg-ember/90 hover:bg-ember text-white'
              }`}
            >
              <BookOpen size={12} />
              <span className="hidden xs:inline">Notebook Studio</span>
              <span className="xs:hidden">Studio</span>
            </Link>

            <Link 
              to="/soft-skills" 
              className={`px-2.5 py-0.5 sm:py-1 rounded-full border shadow-2xs flex items-center gap-1 text-xs font-bold tracking-tight transition-colors ${
                location.pathname.startsWith('/soft-skills')
                  ? 'bg-moss text-white border-moss'
                  : 'text-pine hover:text-moss bg-linden/40 hover:bg-linden border-moss/20'
              }`}
            >
              <Sparkles size={12} className={location.pathname.startsWith('/soft-skills') ? 'text-white' : 'text-moss'} />
              <span>Soft Skills</span>
            </Link>

            <Link
              to="/learn"
              aria-label="My learning"
              title="My learning"
              className={`p-1.5 sm:px-2.5 sm:py-1 rounded-full border flex items-center gap-1 text-xs font-bold transition-colors ${
                location.pathname === '/learn' ? 'bg-pine text-white border-pine' : 'text-pine bg-white/60 border-linden hover:bg-linden/50'
              }`}
            >
              <GraduationCap size={14} />
              <span className="hidden lg:inline">My learning</span>
            </Link>

            {authReady && (
              user ? (
                <div className="flex items-center gap-1.5 pl-1 border-l border-linden/80">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || 'Learner'}
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 rounded-full border border-moss/40 object-cover"
                    />
                  ) : (
                    <span className="w-6 h-6 rounded-full bg-moss/15 text-moss flex items-center justify-center">
                      <User size={13} />
                    </span>
                  )}
                  <span className="hidden md:inline text-xs font-bold text-pine max-w-[110px] truncate">
                    {user.displayName?.split(' ')[0] || 'Scholar'}
                  </span>
                  <button
                    type="button"
                    onClick={signOutUser}
                    title="Sign out"
                    className="p-1 rounded-lg text-pine/70 hover:text-pine hover:bg-linden/50 transition-colors cursor-pointer"
                  >
                    <LogOut size={13} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={signInWithGoogle}
                  aria-label="Sign in to sync learning progress"
                  title="Sign in to sync learning progress"
                  disabled={signingIn}
                  className="px-2.5 py-0.5 sm:py-1 rounded-full bg-pine hover:bg-moss text-white text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer disabled:opacity-60 shadow-2xs"
                >
                  <LogIn size={12} />
                  <span className="hidden sm:inline">{signingIn ? 'Signing in...' : 'Sign in to sync'}</span>
                </button>
              )
            )}
          </div>
        </div>
      </nav>
      
      {/* Main View Area with Dynamic Bottom Padding */}
      <main className={`flex-1 pt-[46px] transition-all duration-300 ${
        isFooterExpanded ? 'pb-[95px] md:pb-[105px]' : 'pb-[28px] md:pb-[32px]'
      }`}>
        {children}
      </main>

      {/* Collapsible Modern & Sleek Fixed Footer */}
      <footer className="fixed bottom-0 left-0 right-0 z-50 bg-pine/95 backdrop-blur-md text-white border-t border-moss/30 shadow-2xl transition-all duration-300 flex flex-col items-center justify-center">
        
        {/* Floating Toggle Tab / Button at Top Center Edge */}
        <button
          onClick={() => setIsFooterExpanded(!isFooterExpanded)}
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-pine border border-moss/40 text-wheat hover:text-white hover:bg-moss text-[10px] font-bold flex items-center gap-1 shadow-md cursor-pointer transition-all z-10"
          title={isFooterExpanded ? "Collapse quote section" : "Expand educational quote section"}
        >
          {isFooterExpanded ? (
            <>
              <span>Hide Quote</span>
              <ChevronDown size={12} />
            </>
          ) : (
            <>
              <Quote size={10} className="text-moss" />
              <span>Quote</span>
              <ChevronUp size={12} />
            </>
          )}
        </button>

        {/* Collapsible Quote Sub-Section */}
        <div 
          className={`w-full max-w-5xl transition-all duration-300 ease-in-out overflow-hidden flex flex-col items-center justify-center ${
            isFooterExpanded ? 'max-h-36 opacity-100 pt-3.5 pb-2 px-4 md:px-8' : 'max-h-0 opacity-0 py-0 px-0'
          }`}
        >
          <div className="w-full flex items-center justify-center gap-2 text-center px-2">
            <span className="hidden sm:inline-block text-moss text-base font-serif shrink-0">“</span>
            
            <div className="flex flex-wrap items-center justify-center gap-1.5 md:gap-2 text-xs md:text-sm">
              <span className="italic font-serif text-wheat/90 tracking-wide">
                "{currentQuote.text}"
              </span>
              <span className="font-bold text-moss whitespace-nowrap text-[11px] md:text-xs">
                — {currentQuote.author}
              </span>
            </div>

            <span className="hidden sm:inline-block text-moss text-base font-serif shrink-0">”</span>

            <button
              onClick={handleShuffleQuote}
              title="Show another educational quote"
              className="ml-2 p-1 px-2.5 rounded-lg bg-white/10 hover:bg-moss text-white transition-all cursor-pointer shrink-0 flex items-center gap-1 text-[11px] font-bold border border-white/10 hover:border-moss/40"
            >
              <RefreshCw size={12} className={isRotating ? 'animate-spin' : ''} />
              <span className="hidden sm:inline">New Quote</span>
            </button>
          </div>

          {/* Soft Divider Line */}
          <div className="w-full max-w-3xl border-t border-white/10 my-2" />
        </div>

        {/* Minimal Bottom Bar: Cleanly Centered Copyright & Branding */}
        <div className="w-full py-1.5 px-4 md:px-8 text-[11px] md:text-xs tracking-wide opacity-85 text-wheat text-center font-medium flex items-center justify-center gap-3">
          <span>
            © Developed by <span className="font-bold text-white">Paras Pranav</span> • <span className="font-bold text-moss">For Next-Gen Curious Minds</span>
          </span>
        </div>

      </footer>

    </div>
  );
}

