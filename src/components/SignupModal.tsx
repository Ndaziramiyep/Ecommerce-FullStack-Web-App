import { useState, useEffect } from 'react';
import { X, Mail } from 'lucide-react';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SignupModal = ({ isOpen, onClose }: SignupModalProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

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

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4" onClick={handleOverlayClick}>
      <div className={`relative max-w-4xl w-full h-64 sm:h-80 md:h-96 rounded-lg overflow-hidden transform transition-all duration-300 ease-out ${
        isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&h=600&fit=crop)' }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>

        {/* Close Button */}
        <button 
          onClick={handleClose}
          className="absolute top-2 right-2 md:top-4 md:right-4 p-2 text-white hover:bg-white hover:bg-opacity-20 rounded z-10 transition-colors"
        >
          <X className="h-5 w-5 md:h-6 md:w-6" />
        </button>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 md:px-8">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-6">
            SIGN UP & GET 40% OFF
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-4 md:mb-8 max-w-2xl">
            Signup today for free and be the first to hear of special promotions, new arrivals, designer and offers news.
          </p>

          {/* Email and Password Form */}
          <div className="w-full max-w-md mb-4 md:mb-6 space-y-2">
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-0">
              <div className="flex-1 relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 md:h-5 md:w-5 text-gray-400" />
                <input
                  type="email"
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-8 md:pl-10 pr-4 py-2 md:py-3 text-gray-900 bg-white rounded sm:rounded-l sm:rounded-r-none focus:outline-none text-sm md:text-base"
                />
              </div>
              <button className="bg-blue-600 text-white px-4 md:px-8 py-2 md:py-3 rounded sm:rounded-l-none sm:rounded-r font-medium hover:bg-blue-700 transition-colors text-sm md:text-base">
                SIGN UP
              </button>
            </div>
            <input
              type="password"
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 md:py-3 text-gray-900 bg-white rounded focus:outline-none text-sm md:text-base"
            />
          </div>

          {/* Don't show again checkbox */}
          <label className="flex items-center text-white cursor-pointer text-sm md:text-base">
            <input
              type="checkbox"
              checked={dontShowAgain}
              onChange={(e) => setDontShowAgain(e.target.checked)}
              className="mr-2 md:mr-3 w-3 h-3 md:w-4 md:h-4"
            />
            <span>Don't show this popup again</span>
          </label>
        </div>
      </div>
    </div>
  );
};