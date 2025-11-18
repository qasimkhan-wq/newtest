import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Home, GraduationCap, ListTodo, User, Brain, Lightbulb, CheckCircle, ArrowRight, BookOpen, Award, Target, Search, Palette, ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useState, useMemo, useEffect, useRef } from "react";
import { insiderTips } from "@/data/insiderTips";
import { monthlyTasks } from "@/data/monthlyTasks";
import CollegeMatchCard from "@/components/CollegeMatchCard";
import { dummyCollegeMatches } from "@/data/dummyCollegeMatches";

const FamilyHQ = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string | null>(null);
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const [showNav, setShowNav] = useState(true);
  const [savedColleges, setSavedColleges] = useState<string[]>([]);
  const [currentMonthIndex, setCurrentMonthIndex] = useState(8); // September (0-indexed)
  const lastScrollY = useRef(0);
  const navRef = useRef<HTMLDivElement>(null);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Get current month's tasks
  const currentMonthTasks = useMemo(() => {
    return monthlyTasks[currentMonthIndex].tasks;
  }, [currentMonthIndex]);

  // Rotate insider tips every 45 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTipIndex((prev) => (prev + 1) % insiderTips.length);
    }, 45000);
    return () => clearInterval(interval);
  }, []);

  // Handle scroll to show/hide navigation
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        setShowNav(true);
      } else if (currentScrollY > lastScrollY.current) {
        setShowNav(false);
      } else {
        setShowNav(true);
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Handle click outside navigation to reset active state
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveTab(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const toggleSavedCollege = (collegeId: string) => {
    setSavedColleges(prev => 
      prev.includes(collegeId) 
        ? prev.filter(id => id !== collegeId)
        : [...prev, collegeId]
    );
  };

  const handlePrevMonth = () => {
    setCurrentMonthIndex((prev) => (prev === 0 ? 11 : prev - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonthIndex((prev) => (prev === 11 ? 0 : prev + 1));
  };

  // Dummy data
  const studentName = "Alex";
  const gradeLevel = "Junior";
  
  const personalityTraits = [
    { label: "curious", icon: Search, color: "text-[#C91E7C]" },
    { label: "analytical", icon: Brain, color: "text-[#6B1854]" },
    { label: "creative", icon: Palette, color: "text-[#A33C8B]" }
  ];

  const secretFormula = [
    {
      icon: BookOpen,
      title: "Brainpower",
      description: "academics • rigor • testing",
      gradient: "linear-gradient(135deg, rgba(147, 197, 253, 0.15) 0%, rgba(196, 181, 253, 0.15) 100%)",
      iconBg: "linear-gradient(135deg, rgba(147, 197, 253, 0.2) 0%, rgba(196, 181, 253, 0.2) 100%)"
    },
    {
      icon: Award,
      title: "Impact",
      description: "clubs • leadership • deepening skills",
      gradient: "linear-gradient(135deg, rgba(254, 215, 170, 0.15) 0%, rgba(253, 224, 71, 0.15) 100%)",
      iconBg: "linear-gradient(135deg, rgba(254, 215, 170, 0.2) 0%, rgba(253, 224, 71, 0.2) 100%)"
    },
    {
      icon: Target,
      title: "Narrative",
      description: "strengths • themes • soul scan • essays",
      gradient: "linear-gradient(135deg, rgba(251, 207, 232, 0.15) 0%, rgba(221, 214, 254, 0.15) 100%)",
      iconBg: "linear-gradient(135deg, rgba(251, 207, 232, 0.2) 0%, rgba(221, 214, 254, 0.2) 100%)"
    }
  ];

  const peerBenchmarks = [
    { 
      label: "AP/honors classes (junior year)", 
      value: 5.2, 
      unit: "classes",
      percentage: 52 
    },
    { 
      label: "average PSAT score", 
      value: 1410, 
      unit: "",
      percentage: 70 
    },
    { 
      label: "weekly activity hours", 
      value: 8.5, 
      unit: "hrs/week",
      percentage: 58 
    }
  ];

  const navItems = [
    { id: 'home', icon: Home, label: 'home' },
    { id: 'colleges', icon: GraduationCap, label: 'colleges' },
    { id: 'tasks', icon: ListTodo, label: 'tasks' },
    { id: 'me', icon: User, label: 'me' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 via-pink-50/20 via-purple-50/15 to-gray-50 pb-24">
      {/* 1. STUDENT OVERVIEW - Identity anchor */}
      <div 
        className="border-b border-gray-200/50"
        style={{
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.92) 100%)',
          backdropFilter: 'blur(10px)'
        }}
      >
        <div className="max-w-4xl mx-auto px-6 py-2.5">
          <FadeInSection>
            <div className="flex items-center gap-2.5 flex-wrap">
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400/70 to-purple-400/70 flex items-center justify-center overflow-hidden ring-2 ring-white/50 shadow-sm">
                  <img 
                    src="/Avatar_Boy.png" 
                    alt={studentName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Name & Grade Block */}
              <div className="flex-shrink-0">
                <h1 className="text-base font-bold text-gray-900 leading-tight mb-0.5">
                  {studentName}'s college game plan
                </h1>
                <p className="text-xs text-gray-600 leading-none">
                  {gradeLevel} • Class of 2027
                </p>
              </div>

              {/* Personality Chips */}
              <div className="flex items-center gap-1.5 flex-wrap">
                {personalityTraits.map((trait, index) => {
                  const Icon = trait.icon;
                  return (
                    <div
                      key={index}
                      className="px-2 py-0.5 bg-white/80 backdrop-blur-sm rounded-md text-xs font-medium text-gray-800 shadow-sm border border-gray-200/60 flex items-center gap-1"
                    >
                      <Icon className={`w-3 h-3 ${trait.color}`} strokeWidth={2} />
                      <span>{trait.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Status Indicator */}
              <div className="ml-auto flex items-center gap-1 text-xs text-gray-500">
                <CheckCircle className="w-3 h-3 text-[#C91E7C]" strokeWidth={2} />
                <span className="font-medium">Setup complete</span>
              </div>
            </div>
          </FadeInSection>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-3 space-y-3">
        {/* 2. YOUR 2 MOST IMPORTANT TASKS - First action module */}
        <FadeInSection>
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Your 2 most important tasks</h2>
            
            <Card className="bg-white/95 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-3.5">
              {/* Month Navigation Header */}
              <div className="flex items-center justify-between mb-2">
                <button
                  onClick={handlePrevMonth}
                  className="p-0.5 hover:bg-gray-100 rounded-md transition-colors"
                  aria-label="Previous month"
                >
                  <ChevronLeft className="w-4 h-4 text-gray-600" strokeWidth={2} />
                </button>
                
                <h3 className="text-sm font-semibold text-gray-900">
                  {months[currentMonthIndex]}
                </h3>
                
                <button
                  onClick={handleNextMonth}
                  className="p-0.5 hover:bg-gray-100 rounded-md transition-colors"
                  aria-label="Next month"
                >
                  <ChevronRight className="w-4 h-4 text-gray-600" strokeWidth={2} />
                </button>
              </div>

              {/* Task Cards */}
              <div className="space-y-2">
                {currentMonthTasks.map((task, index) => (
                  <div 
                    key={index} 
                    className="bg-gray-50 rounded-lg h-12 flex items-center px-3 hover:bg-gray-100 hover:shadow-sm transition-all cursor-pointer border border-gray-100/50"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 mb-0 truncate">
                        {task.title}
                      </p>
                      <p className="text-xs text-gray-600 truncate">
                        {task.description}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-[#C91E7C] ml-2 flex-shrink-0">{task.time}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </FadeInSection>

        {/* 3. TOP 3 COLLEGE MATCHES - Second Aha! moment */}
        <FadeInSection>
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-bold text-gray-900">Top 3 college matches</h2>
              <button className="text-sm text-[#C91E7C] font-semibold flex items-center gap-0.5 hover:scale-105 transition-transform">
                see full list
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>
            
            {/* Horizontal scrolling carousel */}
            <div className="flex gap-3 overflow-x-auto pb-3 -mx-6 px-6 scrollbar-hide">
              {dummyCollegeMatches.map((college) => (
                <CollegeMatchCard
                  key={college.id}
                  college={college}
                  isSaved={savedColleges.includes(college.id)}
                  onToggleSave={toggleSavedCollege}
                  isParentView={true}
                  studentGPA={3.7}
                />
              ))}
            </div>
          </div>
        </FadeInSection>

        {/* 4. YOUR SECRET FORMULA - Explanation of matching logic */}
        <FadeInSection>
          <div>
            <div className="flex items-center justify-between mb-2">
              <div>
                <h2 className="text-lg font-bold text-gray-900 mb-0.5">Your secret formula</h2>
                <p className="text-xs text-gray-600">What colleges look for—personalized to you</p>
              </div>
              <button 
                onClick={() => setActiveTab('tasks')}
                className="text-sm text-[#C91E7C] font-semibold flex items-center gap-0.5 hover:scale-105 transition-transform"
              >
                view
                <ArrowRight className="w-4 h-4" strokeWidth={2} />
              </button>
            </div>
            
            {/* Container with connecting line */}
            <div className="relative">
              {/* Connecting line with nodes */}
              <div className="absolute left-0 right-0 top-[50%] -translate-y-1/2 flex items-center justify-between px-[16.66%] pointer-events-none z-0">
                <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-gray-300/15 to-transparent"></div>
              </div>
              
              {/* Node circles */}
              <div className="absolute left-0 right-0 top-[50%] -translate-y-1/2 grid grid-cols-3 pointer-events-none z-0">
                <div className="flex justify-center">
                  <div className="w-2 h-2 rounded-full bg-blue-300/20 border border-blue-400/30"></div>
                </div>
                <div className="flex justify-center">
                  <div className="w-2 h-2 rounded-full bg-amber-300/20 border border-amber-400/30"></div>
                </div>
                <div className="flex justify-center">
                  <div className="w-2 h-2 rounded-full bg-pink-300/20 border border-pink-400/30"></div>
                </div>
              </div>

              {/* 3-Column Grid */}
              <div className="grid grid-cols-3 gap-2.5 relative z-10">
                {secretFormula.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Card 
                      key={index}
                      className="bg-white/95 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 overflow-hidden hover:shadow-md transition-all"
                    >
                      {/* Gradient accent band at top */}
                      <div 
                        className="h-1 w-full"
                        style={{ background: item.gradient }}
                      ></div>
                      
                      <div className="p-3 flex flex-col items-center text-center h-full">
                        {/* Icon with gradient halo */}
                        <div 
                          className="mb-1.5 w-8 h-8 rounded-full flex items-center justify-center"
                          style={{ background: item.iconBg }}
                        >
                          <Icon className="w-4 h-4 text-gray-700" strokeWidth={2} />
                        </div>
                        
                        {/* Title */}
                        <h3 className="text-sm font-semibold text-gray-900 mb-1 leading-tight">
                          {item.title}
                        </h3>
                        
                        {/* Description */}
                        <p className="text-xs text-gray-600 leading-snug">
                          {item.description}
                        </p>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </FadeInSection>

        {/* 5. PROGRESS PULSE - Deeper insight module with locked state */}
        <FadeInSection>
          <div>
            <div className="mb-2">
              <h2 className="text-lg font-bold text-gray-900 mb-0.5">Progress pulse</h2>
              <p className="text-xs text-gray-600">Compare your progress to students pursuing similar goals</p>
            </div>
            
            <Card className="bg-white/95 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-3.5">
              {/* Locked/Incomplete Benchmark Data Section */}
              <div className="relative">
                {/* Blurred/Desaturated Content - More legible */}
                <div 
                  className="opacity-70 pointer-events-none select-none"
                  style={{
                    filter: 'blur(1.5px) grayscale(40%)'
                  }}
                >
                  <h3 className="text-sm font-semibold text-gray-900 mb-2.5">Peers aiming for similar colleges</h3>
                  
                  <div className="space-y-2.5">
                    {peerBenchmarks.map((item, index) => (
                      <div key={index}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-gray-900">{item.label}</span>
                          <span className="text-xs font-semibold text-gray-700">
                            {item.value}{item.unit && ` ${item.unit}`} <span className="text-gray-500 font-normal">(avg)</span>
                          </span>
                        </div>
                        <div className="relative h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#C91E7C] to-[#A33C8B] rounded-full"
                            style={{ width: `${item.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Lock Indicator Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md">
                    <Lock className="w-5 h-5 text-gray-400" strokeWidth={2} />
                  </div>
                </div>
              </div>

              {/* Clear CTA Section - Not Blurred */}
              <div className="mt-3 pt-3 border-t border-gray-200">
                <div className="flex items-start gap-1.5 mb-2">
                  <Brain className="w-4 h-4 text-[#C91E7C] flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <p className="text-xs text-gray-700 leading-relaxed">
                    Complete Soul Scan to see where {studentName} compares to these benchmarks
                  </p>
                </div>
                <RippleButton
                  onClick={() => navigate('/general-chat')}
                  className="w-full h-9 bg-gradient-to-r from-pink-500/90 to-pink-600/90 hover:from-pink-600 hover:to-pink-700 text-white rounded-xl font-semibold shadow-sm text-sm"
                >
                  Complete Soul Scan →
                </RippleButton>
              </div>
            </Card>
          </div>
        </FadeInSection>

        {/* 6. INSIDER TIP - Expert guidance */}
        <FadeInSection>
          <Card className="bg-white/95 backdrop-blur-sm rounded-xl shadow-sm border border-gray-200/50 p-3.5">
            <div className="flex items-start gap-2">
              <div className="flex-shrink-0 mt-0.5">
                <Lightbulb className="w-4 h-4 text-[#C91E7C]" strokeWidth={2} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-600 font-semibold uppercase tracking-wide mb-1">
                  insider tip
                </p>
                <p className="text-sm text-gray-900 leading-relaxed transition-opacity duration-500">
                  {insiderTips[currentTipIndex]}
                </p>
              </div>
            </div>
          </Card>
        </FadeInSection>
      </div>

      {/* Floating Emma Chat Button */}
      <button
        onClick={() => navigate('/general-chat')}
        className="fixed z-30 hover:scale-110 transition-transform duration-300 bg-transparent border-0 p-0"
        style={{
          bottom: '6rem',
          right: '1.5rem',
          animation: 'float 3s ease-in-out infinite, subtle-glow 3s ease-in-out infinite',
          filter: 'drop-shadow(0 4px 20px rgba(201, 30, 124, 0.15))'
        }}
        aria-label="Chat with Emma"
      >
        <img 
          src="/Emma_Icon_Gradient.svg" 
          alt="Emma" 
          className="w-16 h-16 object-contain"
        />
      </button>

      {/* 7. BOTTOM NAVIGATION BAR - Modern Minimal Design with Tooltips */}
      <div 
        ref={navRef}
        className={`fixed bottom-0 left-0 right-0 bg-[#1a1a1a]/98 backdrop-blur-md border-t border-gray-700/50 shadow-2xl z-20 transition-transform duration-300 ease-in-out ${
          showNav ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="max-w-4xl mx-auto px-4 py-2">
          <TooltipProvider delayDuration={300}>
            <div className="flex items-center justify-around">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                const Icon = item.icon;
                
                return (
                  <Tooltip key={item.id}>
                    <TooltipTrigger asChild>
                      <button
                        onClick={() => setActiveTab(item.id)}
                        className={`flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl transition-all hover:scale-105 ${
                          isActive ? 'min-w-[100px]' : ''
                        }`}
                        style={{
                          backgroundColor: isActive ? 'rgba(201, 30, 124, 0.15)' : 'transparent'
                        }}
                      >
                        <Icon 
                          className={`w-5 h-5 transition-colors flex-shrink-0 ${
                            isActive ? 'text-[#C91E7C]' : 'text-gray-400'
                          }`}
                          strokeWidth={2}
                        />
                        {isActive && (
                          <span className="text-xs font-medium text-white whitespace-nowrap">
                            {item.label}
                          </span>
                        )}
                      </button>
                    </TooltipTrigger>
                    <TooltipContent 
                      side="top" 
                      className="bg-gray-900 text-white border-gray-700 text-xs font-medium"
                    >
                      {item.label}
                    </TooltipContent>
                  </Tooltip>
                );
              })}
            </div>
          </TooltipProvider>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes subtle-glow {
          0%, 100% {
            filter: drop-shadow(0 4px 20px rgba(201, 30, 124, 0.15));
          }
          50% {
            filter: drop-shadow(0 4px 24px rgba(201, 30, 124, 0.3));
          }
        }

        @keyframes expandWidth {
          from {
            width: 0%;
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-section {
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        .fade-in-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  );
};

// Fade-in Section Component using Intersection Observer
const FadeInSection = ({ children }: { children: React.ReactNode }) => {
  const [isVisible, setVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  return (
    <div
      ref={domRef}
      className={`fade-in-section ${isVisible ? 'is-visible' : ''}`}
    >
      {children}
    </div>
  );
};

// Ripple Button Component
const RippleButton = ({ 
  children, 
  onClick, 
  className = '', 
  style = {},
  ...props 
}: { 
  children: React.ReactNode; 
  onClick?: () => void; 
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}) => {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = { x, y, id: Date.now() };
    setRipples(prev => [...prev, newRipple]);

    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);

    if (onClick) {
      onClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`relative overflow-hidden ${className}`}
      style={style}
      {...props}
    >
      {children}
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 pointer-events-none"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: '20px',
            height: '20px',
            transform: 'translate(-50%, -50%)',
            animation: 'ripple 0.6s ease-out'
          }}
        />
      ))}
      <style>{`
        @keyframes ripple {
          to {
            transform: translate(-50%, -50%) scale(20);
            opacity: 0;
          }
        }
      `}</style>
    </button>
  );
};

export default FamilyHQ;