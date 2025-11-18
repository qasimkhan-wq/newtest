import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-50 to-white flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <img 
          src="/Emma_Icon_Gradient.svg" 
          alt="Emma" 
          className="w-32 h-32 object-contain mx-auto mb-6"
        />
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8">
          Oops! The page you're looking for doesn't exist.
        </p>
        <Button
          onClick={() => navigate('/')}
          className="bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white rounded-full px-8"
        >
          Go Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;