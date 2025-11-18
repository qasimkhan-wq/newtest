import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mic, Hand } from "lucide-react";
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
  isWelcome?: boolean;
  isCollegeCardsMessage?: boolean;
}

const ParentChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [currentStep, setCurrentStep] = useState(0);
  const [savedColleges, setSavedColleges] = useState<string[]>([]);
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
      
      // Account for back arrow area (approximately 56px) plus desired margin (16px)
      const offset = 72;
      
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
    setUserType('parent');
    
    const message: Message = {
      id: `msg-${Date.now()}`,
      sender: 'emma',
      content: "Thanks for getting your account set up. Let's make this easy from here.\n\nTo get Alex's game plan started, I need one thing from you:\n\nWhat's the biggest part of college planning you're worried about right now?\n\nIs it:",
      options: [
        "Finding right-fit schools",
        "Managing the timeline",
        "Understanding costs",
        "Something else"
      ],
      isWelcome: true
    };
    setMessages([message]);
  }, [setUserType]);

  const addEmmaMessage = (content: string, options?: string[], colleges?: College[], isCollegeCardsMessage?: boolean) => {
    const message: Message = {
      id: `msg-${Date.now()}`,
      sender: 'emma',
      content,
      options,
      colleges,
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
          "I hear you. Let's focus on what matters most.\n\n**Tell me about your student:**\nWhat are they naturally good at? What lights them up?"
        );
        setCurrentStep(1);
        break;

      case 1:
        addEmmaMessage(
          "That's really helpful. Now, academically — how would you describe your student?",
          [
            "Strong academics, top of their class",
            "Solid student, well-rounded",
            "Creative thinker, not always reflected in grades",
            "Still figuring out their academic identity"
          ]
        );
        setCurrentStep(2);
        break;

      case 2:
        addEmmaMessage(
          "Got it. One more thing:\n\n**What matters most to your family** when thinking about college?",
          [
            "Career outcomes and job placement",
            "Academic rigor and reputation",
            "Social fit and student happiness",
            "Cost and financial aid",
            "Location and proximity to home"
          ]
        );
        setCurrentStep(3);
        break;

      case 3:
        addEmmaMessage(
          "Perfect. Based on what you've shared, here are a few colleges that could be a great fit for your student…"
        );
        
        setTimeout(() => {
          addEmmaMessage(
            "These schools might align with your priorities -- this is a starting point. Click the heart to save any that interest you.",
            undefined,
            dummyCollegeMatches,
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
      {/* Back Arrow - Directly on gradient */}
      <div className="px-6 pt-4 pb-2">
        <button
          onClick={() => navigate('/add-child')}
          className="text-gray-700 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" strokeWidth={2} />
        </button>
      </div>

      <div className="px-6 pb-32 pt-2 max-w-3xl mx-auto">
        {messages.length > 0 && (
          <div className="flex justify-start mb-2">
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
                      <div className="text-gray-800 text-base space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold">Hi, I'm Emma</span>
                          <Hand className="w-5 h-5 text-[#E91E8C]" strokeWidth={2} />
                        </div>
                        <p className="leading-snug">
                          Thanks for getting your account set up. Let's make this easy from here.
                        </p>
                        <p className="leading-snug">
                          To get Alex's game plan started, I need one thing from you:
                        </p>
                        <p className="leading-snug">
                          What's the biggest part of college planning you're worried about right now?
                        </p>
                        <p className="leading-snug">
                          Is it:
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
                          isParentView={true}
                        />
                      ))}
                      
                      {/* Navigation button after college cards */}
                      <div className="mt-6">
                        <Button
                          onClick={() => navigate('/hq-preview')}
                          className="w-full h-14 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full text-base font-semibold shadow-lg"
                        >
                          See Your Family HQ Preview →
                        </Button>
                      </div>
                    </div>
                  )}

                  {message.options && message.options.length > 0 && (
                    <div className="mt-4 space-y-2">
                      {message.options.map((option, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleOptionClick(option)}
                          className="w-full text-left px-5 py-2 bg-white border-2 border-pink-200 hover:border-pink-400 hover:bg-pink-50 rounded-full transition-all text-gray-900 text-base shadow-sm"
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
                <div className="bg-gradient-to-r from-pink-500 to-pink-600 text-white rounded-3xl rounded-tr-md p-5 max-w-[85%] shadow-sm">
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
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-pink-600 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:from-pink-600 hover:to-pink-700 transition-all shadow-sm"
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

export default ParentChat;