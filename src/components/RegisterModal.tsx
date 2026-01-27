import { useState, useEffect } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';
import { authAPI, setAuthToken } from '../services/api';
import { useNotification } from '../contexts/NotificationContext';

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin?: () => void;
  onRegisterSuccess?: () => void;
}

export const RegisterModal = ({ isOpen, onClose, onSwitchToLogin, onRegisterSuccess }: RegisterModalProps) => {
  const { addNotification } = useNotification();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await authAPI.register(email, password);
      setAuthToken(response.token);
      addNotification('Registration successful! Welcome email sent to your inbox.', 'success');
      onRegisterSuccess?.();
      setTimeout(() => {
        handleClose();
        setEmail('');
        setPassword('');
      }, 1000);
    } catch (err) {
      addNotification(err instanceof Error ? err.message : 'Registration failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className={`bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row transform transition-transform duration-300 ease-out ${
        isVisible ? 'translate-x-0' : (isOpen ? '-translate-x-full' : 'translate-x-full')
      }`}>
        <div className="bg-blue-600 text-white p-6 md:p-8 flex-1 flex flex-col justify-center">
          <h2 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6">Register</h2>
          <p className="text-base md:text-lg opacity-90">
            Create your account to get<br />
            access to exclusive offers and<br />
            personalized recommendations.
          </p>
        </div>

        <div className="flex-1 p-6 md:p-8 relative">
          <button 
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded"
          >
            <X className="h-5 w-5 md:h-6 md:w-6 text-gray-600" />
          </button>

          <div className="mt-6 md:mt-8">
            <form onSubmit={handleSubmit}>
              <div className="mb-4 md:mb-6">
                <input
                  type="email"
                  placeholder="Enter Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm md:text-base"
                  required
                />
              </div>

              <div className="mb-4 md:mb-6 relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12 text-sm md:text-base"
                  required
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-blue-600 text-white rounded"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              <button 
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-3 rounded font-medium hover:bg-blue-700 transition-colors text-sm md:text-base disabled:opacity-50"
              >
                {isLoading ? 'Creating Account...' : 'CREATE ACCOUNT'}
              </button>
            </form>

            <div className="text-center mt-6">
              <p className="text-gray-600 text-sm md:text-base">
                Already have an account?{' '}
                <button 
                  onClick={onSwitchToLogin}
                  className="text-blue-600 hover:text-blue-700 font-medium hover:underline bg-none border-none cursor-pointer"
                >
                  Sign In
                </button>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};