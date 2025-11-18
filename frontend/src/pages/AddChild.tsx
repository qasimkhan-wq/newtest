import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const AddChild = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    graduationYear: ""
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/chat');
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear + i);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-50 to-white">
      {/* Back Arrow - Directly on gradient */}
      <div className="px-6 pt-4 pb-2">
        <button
          onClick={() => navigate('/account')}
          className="text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" strokeWidth={2} />
        </button>
      </div>

      <div className="max-w-md mx-auto px-6 py-8">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img 
            src="/Emma_Icon_Gradient.svg" 
            alt="Emma" 
            className="w-24 h-24 object-contain"
          />
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Tell us about your student
          </h1>
          <p className="text-base text-gray-600">
            We'll personalize Emma's guidance for them
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Input
              id="childFirstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              required
              className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
              placeholder="Student's first name"
            />
          </div>

          <div>
            <Label htmlFor="graduationYear" className="text-sm text-gray-700 font-medium mb-2 block">
              Expected High School Graduation Year
            </Label>
            <Select
              value={formData.graduationYear}
              onValueChange={(value) => setFormData({...formData, graduationYear: value})}
              required
            >
              <SelectTrigger className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400">
                <SelectValue placeholder="Select year" />
              </SelectTrigger>
              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="pt-4 space-y-3">
            <button
              type="submit"
              className="w-full h-14 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full text-base font-bold shadow-lg transition-all"
            >
              Continue to Emma
            </button>
            
            <button
              type="button"
              className="w-full h-12 text-gray-600 hover:text-gray-900 font-medium transition-colors"
            >
              Save & Add Another Child
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddChild;