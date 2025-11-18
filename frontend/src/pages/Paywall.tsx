import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Users, Calendar, TrendingUp, MessageCircle } from "lucide-react";
import { Card } from "@/components/ui/card";

const Paywall = () => {
  const navigate = useNavigate();

  const valuePillars = [
    {
      icon: Users,
      title: "A Complete Parent–Student System",
      description: "Invite your student, sync progress, and finally get on the same page."
    },
    {
      icon: Calendar,
      title: "Precise College Matching",
      description: "Personalized recs powered by your student's academics, identity, and goals."
    },
    {
      icon: Calendar,
      title: "A Monthly Admissions Roadmap",
      description: "Clear steps, expert advice, and deadlines — no more guessing."
    },
    {
      icon: TrendingUp,
      title: "Know Where You Stand",
      description: "Know whether your student is on track with community and peer benchmarks."
    },
    {
      icon: MessageCircle,
      title: "24/7 AI Guidance",
      description: "Get answers without waiting for a counselor or midnight doomscrolling."
    }
  ];

  const handleUpgrade = () => {
    // Simulate payment success
    setTimeout(() => {
      navigate('/invite-student');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-pink-200 via-purple-100 to-white">
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-4">
            <img 
              src="/Emma_Icon_Gradient.svg" 
              alt="Emma Advisor" 
              className="h-24 object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1 leading-tight tracking-tight">
            Unlock Expert Guidance Instantly
          </h1>
          <div className="bg-gradient-to-b from-white/60 to-white/80 backdrop-blur-sm rounded-[20px] px-5 py-3 inline-block shadow-sm">
            <p className="text-lg text-gray-800 leading-snug">
              Reduce stress, eliminate guesswork, and give your student a real admissions advantage without hiring the $5K counselor.
            </p>
          </div>
        </div>

        {/* Value Pillars Card */}
        <Card className="bg-white rounded-3xl border border-gray-200/80 p-6 mb-6 shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
          <div className="grid md:grid-cols-2 gap-7">
            {valuePillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    <Icon className="w-5 h-5 text-[#E91E8C]/85" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900 mb-1 leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Pricing */}
        <div className="text-center mb-6">
          <div className="inline-block bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-6 shadow-md border-2 border-pink-200/85">
            <p className="text-5xl font-black text-black mb-3">$49</p>
            <p className="text-gray-700 text-base font-semibold mb-2">per month</p>
            <p className="text-gray-500 text-xs font-normal italic">
              Equivalent to one hour with a private counselor — for an entire month
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mb-6">
          <Button
            onClick={handleUpgrade}
            size="lg"
            className="w-full h-[50px] text-base font-bold bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all"
            style={{
              boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15), inset 0 1px 2px rgba(255, 255, 255, 0.2)'
            }}
          >
            Unlock Your Family College Plan
          </Button>
          <p className="text-center text-xs text-gray-500 mt-1.5 font-medium">
            No risk • Cancel anytime • 30-day money-back guarantee
          </p>
        </div>

        {/* Trust Bar */}
        <div className="pt-2 flex flex-col items-center justify-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#5A5A5A] font-medium">
              Built by experts in college admissions and AI
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#5A5A5A] font-medium">
              Backed by evidence-based advising principles
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#5A5A5A] font-medium">
              Trusted by families from 100+ high schools
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Paywall;