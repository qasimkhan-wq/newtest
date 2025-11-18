import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Mic, Hand } from "lucide-react";

interface Message {
  id: string;
  sender: 'emma' | 'user';
  content: string;
}

const GeneralChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasInitialized = useRef(false);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (hasInitialized.current) return;
    
    hasInitialized.current = true;
    
    const welcomeMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'emma',
      content: "Ask me anything about college — I've got you {{wave}}"
    };
    setMessages([welcomeMessage]);
  }, []);

  const addEmmaMessage = (content: string) => {
    const message: Message = {
      id: `msg-${Date.now()}`,
      sender: 'emma',
      content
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

  const handleSendMessage = () => {
    if (!currentInput.trim()) return;

    addUserMessage(currentInput);
    const userMessage = currentInput;
    setCurrentInput("");

    // Simulate Emma's response
    setTimeout(() => {
      generateEmmaResponse(userMessage);
    }, 1000);
  };

  const generateEmmaResponse = (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Simple response logic based on keywords
    if (lowerMessage.includes('college') || lowerMessage.includes('school') || lowerMessage.includes('match')) {
      addEmmaMessage(
        "Great question about college matching! Based on Alex's profile, I'd recommend exploring schools that align with their interests and academic strengths.\n\nWould you like me to:\n• Show you more personalized college recommendations\n• Explain how we match colleges to students\n• Help you understand reach/target/safety schools"
      );
    } else if (lowerMessage.includes('essay') || lowerMessage.includes('write') || lowerMessage.includes('application')) {
      addEmmaMessage(
        "Essays are such an important part of the application! The key is to tell a story that reveals something colleges can't learn from grades or activities.\n\nI can help you:\n• Brainstorm essay topics that showcase Alex's unique perspective\n• Review essay drafts and provide feedback\n• Understand what different prompts are really asking for\n\nWhat would be most helpful right now?"
      );
    } else if (lowerMessage.includes('timeline') || lowerMessage.includes('when') || lowerMessage.includes('deadline')) {
      addEmmaMessage(
        "Timing is everything in the college process! For a junior, here's what's most important right now:\n\n**This semester:**\n• Finalize spring course schedule\n• Prepare for standardized tests\n• Deepen involvement in key activities\n\n**Coming up:**\n• Summer planning (programs, jobs, activities)\n• College list building\n• Campus visits\n\nWant me to create a personalized timeline for Alex?"
      );
    } else if (lowerMessage.includes('financial') || lowerMessage.includes('aid') || lowerMessage.includes('scholarship') || lowerMessage.includes('cost')) {
      addEmmaMessage(
        "Financial aid and scholarships are crucial considerations! Here's what you should know:\n\n• **FAFSA** opens October 1st of senior year\n• **CSS Profile** required by many private schools\n• **Merit scholarships** often have earlier deadlines\n• **Net Price Calculators** help estimate actual costs\n\nEach college's financial aid package can vary significantly. Would you like help understanding how to maximize aid opportunities?"
      );
    } else if (lowerMessage.includes('visit') || lowerMessage.includes('tour') || lowerMessage.includes('campus')) {
      addEmmaMessage(
        "Campus visits are so valuable for getting a feel for fit! Here are some tips:\n\n**Virtual visits:**\n• Great for initial exploration\n• Can do many schools quickly\n• Check out student vlogs and social media\n\n**In-person visits:**\n• Try to visit when school is in session\n• Take the official tour AND explore on your own\n• Talk to current students\n• Sit in on a class if possible\n\nWant help planning which schools to visit first?"
      );
    } else if (lowerMessage.includes('soul scan') || lowerMessage.includes('profile') || lowerMessage.includes('strength')) {
      addEmmaMessage(
        "Understanding Alex's unique strengths and interests is key to finding the right colleges!\n\nThe **Soul Scan** helps identify:\n• Personality traits and learning style\n• Core interests and motivations\n• Best-fit college environments\n• Potential career directions\n\nHas Alex completed their Soul Scan yet? It only takes about 8 minutes and provides really valuable insights."
      );
    } else if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
      addEmmaMessage(
        "You're so welcome! I'm here whenever you need guidance. Feel free to ask me anything, anytime. 😊"
      );
    } else {
      addEmmaMessage(
        "That's a great question! I'm here to help you navigate the college process.\n\nI can assist with:\n• Finding the right colleges for Alex\n• Understanding application requirements and timelines\n• Essay and activity guidance\n• Financial aid strategies\n• Test prep planning\n\nWhat specific aspect would you like to explore?"
      );
    }
  };

  const renderFormattedText = (text: string) => {
    // Split by both bold markers and wave icon marker
    const parts = text.split(/(\*\*.*?\*\*|\{\{wave\}\})/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const boldText = part.slice(2, -2);
        return <strong key={index} className="font-bold">{boldText}</strong>;
      } else if (part === '{{wave}}') {
        return <Hand key={index} className="inline w-5 h-5 text-[#E91E8C] ml-1" strokeWidth={2} />;
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-purple-50/30 to-gray-50">
      <div className="sticky top-0 z-10 bg-white/40 backdrop-blur-md border-b border-white/50 px-6 py-4">
        <div className="flex items-center justify-between max-w-3xl mx-auto">
          <button
            onClick={() => navigate('/hq')}
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-6 h-6" strokeWidth={2} />
          </button>
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-900">Chat with Emma</p>
          </div>
          <div className="w-6"></div>
        </div>
      </div>

      <div className="px-6 pb-32 pt-4 max-w-3xl mx-auto">
        {messages.length > 0 && (
          <div className="mb-4">
            <img 
              src="/Emma_Icon_Gradient.svg" 
              alt="Emma" 
              className="w-24 h-24 object-contain"
            />
          </div>
        )}

        {messages.map((message) => (
          <div key={message.id} className="mb-6">
            {message.sender === 'emma' ? (
              <div className="flex justify-start">
                <div className="max-w-[85%]">
                  <div className="bg-white/90 backdrop-blur-sm rounded-3xl rounded-tl-md p-5 shadow-sm">
                    <p className="text-gray-800 whitespace-pre-line leading-relaxed text-base">
                      {renderFormattedText(message.content)}
                    </p>
                  </div>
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

      <div className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-200/50 p-4 pb-3 shadow-lg">
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <Input
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              placeholder="Ask Emma anything..."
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
          
          {/* Disclaimer */}
          <p className="text-center text-[11px] text-gray-500 opacity-75 mt-1.5">
            Emma can make mistakes — double-check important info.
          </p>
        </div>
      </div>
    </div>
  );
};

export default GeneralChat;