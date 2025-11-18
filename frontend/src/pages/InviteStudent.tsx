import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Copy, Mail, Link2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const InviteStudent = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const inviteLink = "https://emma-advisor.com/student/join?code=ABC123";

  const handleSendEmail = () => {
    toast.success("Invitation sent to " + email);
    setTimeout(() => {
      navigate('/student/join');
    }, 1500);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(inviteLink);
    toast.success("Link copied to clipboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-50 to-white">
      <div className="max-w-2xl mx-auto px-6 py-12">
        {/* Success Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Your Family HQ is now unlocked!
          </h1>
          <div className="max-w-[550px] mx-auto">
            <p className="text-xl text-gray-600 leading-relaxed">
              Now it's Alex's turn.
              <br />
              <br />
              Send the invite so Alex can get their own dashboard with college matches, milestones, and a clear roadmap.
            </p>
          </div>
        </div>

        {/* Invitation Cards */}
        <div className="space-y-6">
          {/* Email Invitation Card */}
          <Card className="bg-white rounded-3xl shadow-md border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center">
                <Mail className="w-4 h-4 text-[#F36E81]" strokeWidth={1.5} />
              </div>
              <Label htmlFor="email" className="text-lg font-semibold text-gray-900">
                Send invitation via email
              </Label>
            </div>
            <div className="flex gap-3">
              <Input
                id="email"
                type="email"
                placeholder="student@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 h-12 rounded-xl border-gray-300 focus:border-[#F36E81] focus:ring-[#F36E81]"
              />
              <Button
                onClick={handleSendEmail}
                disabled={!email}
                className="h-12 px-6 bg-gradient-to-r from-[#F36E81] to-[#E91E8C] hover:from-[#C33CAB] hover:to-[#D01A7D] text-white rounded-xl font-semibold shadow-sm"
              >
                <Mail className="w-4 h-4 mr-2" strokeWidth={2} />
                Send
              </Button>
            </div>
          </Card>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-gradient-to-b from-pink-100 via-purple-50 to-white text-gray-500 font-medium">
                OR
              </span>
            </div>
          </div>

          {/* Link Sharing Card */}
          <Card className="bg-white rounded-3xl shadow-md border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
                <Link2 className="w-4 h-4 text-[#F36E81]" strokeWidth={1.5} />
              </div>
              <Label className="text-lg font-semibold text-gray-900">
                Share invitation link
              </Label>
            </div>
            <div className="flex gap-3">
              <Input
                value={inviteLink}
                readOnly
                className="flex-1 h-12 rounded-xl bg-gray-50 border-gray-300"
              />
              <Button
                onClick={handleCopyLink}
                variant="outline"
                className="h-12 px-6 rounded-xl border-gray-300 hover:border-[#F36E81] hover:bg-pink-50 hover:text-[#C33CAB] font-semibold"
              >
                <Copy className="w-4 h-4 mr-2" strokeWidth={2} />
                Copy
              </Button>
            </div>
          </Card>

          {/* Skip Button */}
          <Button
            onClick={() => navigate('/hq')}
            variant="ghost"
            className="w-full h-12 rounded-xl text-gray-600 hover:text-gray-900 hover:bg-gray-100 font-medium"
          >
            Skip for now, go to Family HQ
            <ArrowRight className="w-4 h-4 ml-2" strokeWidth={2} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default InviteStudent;