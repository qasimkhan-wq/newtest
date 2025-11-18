import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mic, Check, Hand } from "lucide-react";
import { useUser } from "@/contexts/UserContext";
import CollegeMatchCard from "@/components/CollegeMatchCard";
import { dummyCollegeMatches } from "@/data/dummyCollegeMatches";
import { College } from "@/types";

interface Message {
  id: string;
  sender: 'emma' | 'user';
  content: string;
  options?: string[];
  colleges?: College[];
  isMultiSelect?: boolean;
  isWelcome?: boolean;
  isCollegeCardsMessage?: boolean;
}

const StudentChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [savedColleges, setSavedColleges] = useState<string[]>([]);
  const [selectedVibes, setSelectedVibes] = useState<string[]>([]);
  const [selectedHelp, setSelectedHelp] = useState<string[]>([]);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const [collegeCardsRendered, setCollegeCardsRendered] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const collegeCardsMessageRef = useRef<HTMLDivElement>(null);
  const hasInitialized = useRef(false);
  const navigate = useNavigate();
  const { setUserType } = useUser();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCollegeCardsMessage = () => {
    if (collegeCardsMessageRef.current) {
      // Get the element's position
      const element = collegeCardsMessageRef.current;
      const elementRect = element.getBoundingClientRect();
      const absoluteElementTop = elementRect.top + window.pageYOffset;
      
      // Account for sticky header (approximately 72px) plus desired margin (16px)
      const offset = 88;
      
      // Scroll to position with offset
      window.scrollTo({
        top: absoluteElementTop - offset,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    // Check if we just rendered the college cards message
    const hasCollegeCardsMessage = messages.some(msg => msg.isCollegeCardsMessage);
    
    if (hasCollegeCardsMessage && !collegeCardsRendered) {
      // First time college cards are rendered - scroll to show the message at top
      setCollegeCardsRendered(true);
      // Delay to ensure DOM is fully rendered with all cards
      setTimeout(() => {
        scrollToCollegeCardsMessage();
      }, 300);
    } else if (hasUserInteracted && collegeCardsRendered) {
      // After college cards are shown and user interacts, resume normal scroll
      scrollToBottom();
    } else if (hasUserInteracted && !hasCollegeCardsMessage) {
      // Normal scroll behavior for other messages after user interaction
      scrollToBottom();
    }
  }, [messages, hasUserInteracted, collegeCardsRendered]);

  useEffect(() => {
    if (hasInitialized.current) return;
    
    hasInitialized.current = true;
    setUserType('student');
    
    const welcomeMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'emma',
      content: "Hey! I'm Emma.\nIf you're not sure where to start with college, that's exactly what I'm here for. I'll make college admissions clear and simple.",
      isWelcome: true
    };
    setMessages([welcomeMessage]);

    setTimeout(() => {
      const questionMessage: Message = {
        id: `msg-${Date.now() + 1}`,
        sender: 'emma',
        content: "How do you want Emma to help you? (choose all that fit)",
        options: [
          "Make things easier with my parent about college",
          "Take some of the pressure off",
          "Keep me on track with deadlines + requirements",
          "Explain the 'unwritten rules' of getting in",
          "Help me figure out where I should even apply"
        ],
        isMultiSelect: true
      };
      setMessages(prev => [...prev, questionMessage]);
    }, 1000);
  }, [setUserType]);

  const addEmmaMessage = (content: string, options?: string[], colleges?: College[], isMultiSelect?: boolean, isCollegeCardsMessage?: boolean) => {
    const message: Message = {
      id: `msg-${Date.now()}`,
      sender: 'emma',
      content,
      options,
      colleges,
      isMultiSelect,
      isCollegeCardsMessage
    };
    setMessages(prev => [...prev, message]);
  };

  const addUserMessage = (content: string) => {
    const message: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      content
    };
    setMessages(prev => [...prev, message]);
  };

  const toggleSavedCollege = (collegeId: string) => {
    setSavedColleges(prev => 
      prev.includes(collegeId) 
        ? prev.filter(id => id !== collegeId)
        : [...prev, collegeId]
    );
  };

  const toggleVibeSelection = (vibe: string) => {
    setSelectedVibes(prev => 
      prev.includes(vibe)
        ? prev.filter(v => v !== vibe)
        : [...prev, vibe]
    );
  };

  const toggleHelpSelection = (help: string) => {
    setSelectedHelp(prev => 
      prev.includes(help)
        ? prev.filter(h => h !== help)
        : [...prev, help]
    );
  };

  const handleMultiSelectContinue = () => {
    setHasUserInteracted(true);
    
    if (currentStep === 0) {
      const response = selectedHelp.join(", ");
      addUserMessage(response);
      setSelectedHelp([]);
      
      setTimeout(() => {
        processResponse(response);
      }, 1000);
    } else if (currentStep === 3) {
      const response = selectedVibes.join(", ");
      addUserMessage(response);
      setSelectedVibes([]);
      
      setTimeout(() => {
        processResponse(response);
      }, 1000);
    }
  };

  const handleSendMessage = () => {
    if (!currentInput.trim()) return;

    setHasUserInteracted(true);
    addUserMessage(currentInput);
    const response = currentInput;
    setCurrentInput("");

    setTimeout(() => {
      processResponse(response);
    }, 1000);
  };

  const handleOptionClick = (option: string) => {
    setHasUserInteracted(true);
    addUserMessage(option);
    setTimeout(() => {
      processResponse(option);
    }, 1000);
  };

  const processResponse = (response: string) => {
    switch (currentStep) {
      case 0:
        addEmmaMessage(
          "I can help you with that! First, what class do you enjoy or feel curious about?"
        );
        setCurrentStep(1);
        break;

      case 1:
        addEmmaMessage(
          "What's your current unweighted GPA?",
          [
            "4.0 or higher",
            "3.7 - 3.9",
            "3.3 - 3.6",
            "3.0 - 3.2",
            "2.7 - 2.9",
            "Below 2.7"
          ]
        );
        setCurrentStep(2);
        break;

      case 2:
        addEmmaMessage(
          "Ok, last question. When you think about college, what kind of vibe are you looking for?\n\n(You can pick more than one!)",
          [
            "Big city / urban energy",
            "Smaller, tight-knit community",
            "Lots of outdoorsy, chill people",
            "A place with big school spirit, sports, and energy",
            "Not sure yet"
          ],
          undefined,
          true
        );
        setCurrentStep(3);
        break;

      case 3:
        addEmmaMessage(
          "Okay, based on what you've shared so far, here are a few colleges students like you often explore first…"
        );
        
        setTimeout(() => {
          addEmmaMessage(
            "These schools match your vibe and interests. Click the heart to save any that feel right.",
            undefined,
            dummyCollegeMatches,
            false,
            true // Mark this as the college cards message
          );
          setCurrentStep(4);
        }, 1500);
        break;

      case 4:
        // Step 4 is now handled by the button after college cards
        break;
    }
  };

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const boldText = part.slice(2, -2);
        return <strong key={index} className="font-bold">{boldText}</strong>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50/30 to-gray-50">
      <div className="sticky top-0 z-10 bg-white/40 backdrop-blur-md border-b border-white/50 px-6 py-4">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          <button
            onClick={() => navigate('/student/verify')}
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" strokeWidth={2} />
          </button>
          <div></div>
        </div>
      </div>

      <div className="px-6 pb-32 pt-2 max-w-3xl mx-auto">
        {messages.length > 0 && (
          <div className="mb-2">
            <img 
              src="/Emma_Icon_Gradient.svg" 
              alt="Emma" 
              className="w-24 h-24 object-contain"
            />
          </div>
        )}

        {messages.length > 0 && (
          <div className="text-left mb-4">
            <h1 className="text-3xl font-bold text-[#2A1F2E]">
              Welcome to Emma Advisor
            </h1>
          </div>
        )}

        {messages.map((message) => (
          <div 
            key={message.id} 
            className="mb-6"
            ref={message.isCollegeCardsMessage ? collegeCardsMessageRef : null}
          >
            {message.sender === 'emma' ? (
              <div className="flex justify-start">
                <div className="max-w-[85%]">
                  <div className="bg-white/90 backdrop-blur-sm rounded-3xl rounded-tl-md p-5 shadow-sm">
                    {message.isWelcome ? (
                      <div className="text-gray-800 text-base">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="font-semibold">Hey! I'm Emma</span>
                          <Hand className="w-5 h-5 text-[#E91E8C]" strokeWidth={2} />
                        </div>
                        <p className="leading-snug">
                          {message.content.split('\n').slice(1).join('\n')}
                        </p>
                      </div>
                    ) : (
                      <p className="text-gray-800 whitespace-pre-line leading-relaxed text-base">
                        {renderFormattedText(message.content)}
                      </p>
                    )}
                  </div>

                  {message.colleges && message.colleges.length > 0 && (
                    <div className="mt-4 space-y-4">
                      {message.colleges.map((college) => (
                        <CollegeMatchCard
                          key={college.id}
                          college={college}
                          isSaved={savedColleges.includes(college.id)}
                          onToggleSave={toggleSavedCollege}
                          isParentView={false}
                        />
                      ))}
                      
                      {/* Navigation button after college cards */}
                      <div className="mt-6">
                        <Button
                          onClick={() => navigate('/hq')}
                          className="w-full h-14 bg-gradient-to-r from-[#F36E81] to-[#E91E8C] hover:from-[#C33CAB] hover:to-[#D01A7D] text-white rounded-full text-base font-semibold shadow-lg"
                        >
                          Go to your dashboard →
                        </Button>
                      </div>
                    </div>
                  )}

                  {message.options && message.options.length > 0 && message.isMultiSelect && (
                    <div className="mt-4 space-y-2">
                      {message.options.map((option, idx) => {
                        const isSelected = currentStep === 0 
                          ? selectedHelp.includes(option)
                          : selectedVibes.includes(option);
                        return (
                          <button
                            key={idx}
                            onClick={() => {
                              if (currentStep === 0) {
                                toggleHelpSelection(option);
                              } else {
                                toggleVibeSelection(option);
                              }
                            }}
                            className={`
                              w-full px-5 py-2 rounded-full transition-all shadow-sm
                              flex items-center justify-between
                              ${isSelected
                                ? 'bg-gradient-to-r from-[#F36E81] to-[#E91E8C] text-white border-2 border-transparent'
                                : 'bg-white border-2 border-pink-200 hover:border-[#F36E81] hover:bg-pink-50 text-gray-900'
                              }
                            `}
                          >
                            <span className="text-base text-left flex-1">
                              {option}
                            </span>
                            {isSelected && (
                              <Check className="w-5 h-5 flex-shrink-0 ml-2" strokeWidth={2.5} />
                            )}
                          </button>
                        );
                      })}
                      
                      {((currentStep === 0 && selectedHelp.length > 0) || 
                        (currentStep === 3 && selectedVibes.length > 0)) && (
                        <Button
                          onClick={handleMultiSelectContinue}
                          className="w-full mt-4 h-12 bg-gradient-to-r from-[#F36E81] to-[#E91E8C] hover:from-[#C33CAB] hover:to-[#D01A7D] text-white rounded-full font-semibold shadow-sm"
                        >
                          Continue
                        </Button>
                      )}
                    </div>
                  )}

                  {message.options && message.options.length > 0 && !message.isMultiSelect && (
                    <div className="mt-4 space-y-2">
                      {message.options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleOptionClick(option)}
                          className="w-full text-left px-5 py-2 bg-white border-2 border-pink-200 hover:border-[#F36E81] hover:bg-pink-50 rounded-full transition-all text-gray-900 text-base shadow-sm"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex justify-end">
                <div className="bg-gradient-to-r from-[#F36E81] to-[#E91E8C] text-white rounded-3xl rounded-tr-md p-5 max-w-[85%] shadow-sm">
                  <p className="leading-relaxed text-base">{message.content}</p>
                </div>
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {currentStep < 4 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-200/50 p-4 shadow-lg">
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <Input
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                placeholder="Say or ask anything"
                className="pr-12 h-12 rounded-full bg-white border-gray-300 focus:border-pink-400 focus:ring-pink-400 text-gray-800 placeholder:text-gray-400 shadow-sm"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
              />
              <button
                onClick={handleSendMessage}
                disabled={!currentInput.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-[#F36E81] to-[#E91E8C] flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:from-[#C33CAB] hover:to-[#D01A7D] transition-all shadow-sm"
              >
                <Mic className="w-4 h-4 text-white" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentChat;