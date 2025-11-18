import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { AuthService } from "@/utils";
import { toast } from "sonner";

const ParentVerify = () => {
  const [formData, setFormData] = useState({
    code: "123456", // Auto-fill with development code
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Get stored email from signup step
    const storedEmail = sessionStorage.getItem('signup_email');
    if (storedEmail) {
      setFormData(prev => ({ ...prev, email: storedEmail }));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const userId = sessionStorage.getItem('signup_user_id');
    if (!userId) {
      toast.error("Session expired. Please start signup again.");
      navigate('/signup');
      return;
    }

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password) {
      toast.error("Please fill in all fields");
      return;
    }

    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsLoading(true);
    try {
      await AuthService.verifyParent({
        user_id: userId,
        code: formData.code,
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        password: formData.password,
      });

      toast.success("Account created successfully!");
      
      // Clear session storage
      sessionStorage.removeItem('signup_user_id');
      sessionStorage.removeItem('signup_email');
      
      // Navigate to account setup (next step in original flow)
      navigate('/account');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-50 to-white">
      {/* Back Arrow */}
      <div className="px-6 pt-4 pb-2">
        <button
          onClick={() => navigate('/signup')}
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
            Complete your profile
          </h1>
          <p className="text-base text-gray-600">
            Tell us a bit about yourself
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName" className="text-gray-700">First Name</Label>
              <Input
                id="firstName"
                name="firstName"
                type="text"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
                placeholder="John"
              />
            </div>
            <div>
              <Label htmlFor="lastName" className="text-gray-700">Last Name</Label>
              <Input
                id="lastName"
                name="lastName"
                type="text"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
                placeholder="Doe"
              />
            </div>
          </div>

          <div>
            <Label htmlFor="email" className="text-gray-700">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-gray-700">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
              placeholder="••••••••"
            />
            <p className="text-xs text-gray-500 mt-1">At least 8 characters</p>
          </div>

          <div>
            <Label htmlFor="confirmPassword" className="text-gray-700">Confirm Password</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="h-12 rounded-xl border-gray-300 focus:border-pink-400 focus:ring-pink-400"
              placeholder="••••••••"
            />
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-14 bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full text-base font-bold shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating Account...' : 'Continue'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ParentVerify;