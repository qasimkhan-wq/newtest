import { useState } from "react";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const ParentAccount = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/add-child');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-50 to-white">
      {/* Back Arrow - Directly on gradient */}
      <div className="px-6 pt-4 pb-2">
        <button
          onClick={() => navigate('/verify')}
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
            Great! Let's get started
          </h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Parent information label */}
          <div className="text-left mb-2">
            <p className="text-sm text-gray-600">Parent information</p>
          </div>

          <div>
            <Input
              id="firstName"
              type="text"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
              required
              className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
              placeholder="First name"
            />
          </div>

          <div>
            <Input
              id="lastName"
              type="text"
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
              required
              className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
              placeholder="Last name"
            />
          </div>

          <div>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
              placeholder="Email"
            />
          </div>

          <div>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
              className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
              placeholder="Enter password"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full h-14 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full text-base font-bold shadow-lg transition-all"
            >
              Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ParentAccount;