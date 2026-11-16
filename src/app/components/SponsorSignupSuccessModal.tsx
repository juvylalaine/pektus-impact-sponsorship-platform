import { useNavigate } from "react-router"

interface SponsorSignupSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  sponsorName: string
}

export function SponsorSignupSuccessModal({
  isOpen,
  onClose,
  sponsorName,
}: SponsorSignupSuccessModalProps) {
  const navigate = useNavigate()

  if (!isOpen) return null

  const handleViewDashboard = () => {
    onClose()
    navigate("/sponsor/dashboard")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4 animate-fadeIn">
      <div className="bg-gradient-to-br from-white to-indigo-50 rounded-3xl max-w-lg w-full p-10 relative shadow-2xl animate-scaleIn border border-indigo-100">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Success Icon with Animation */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-xl animate-bounce-once">
          <span className="text-5xl">🎉</span>
        </div>

        {/* Title */}
        <h2 className="text-3xl font-bold text-center mb-3 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Welcome to Pektus, {sponsorName.split(" ")[0]}!
        </h2>

        {/* Main Message */}
        <p className="text-gray-600 text-center mb-6 leading-relaxed text-lg">
          Your profile has been successfully registered.
        </p>

        {/* Feature Highlights */}
        <div className="bg-white rounded-2xl p-6 mb-6 border border-indigo-100 shadow-sm">
          <h3 className="font-bold text-sm text-gray-900 mb-4 text-center">
            What's Next?
          </h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">👥</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">
                  Browse Real Athletes
                </p>
                <p className="text-xs text-gray-600">
                  Discover verified athletes aligned with your values
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">💫</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">
                  Express Support
                </p>
                <p className="text-xs text-gray-600">
                  Connect directly with athletes making community impact
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center flex-shrink-0">
                <span className="text-lg">📊</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-gray-900">
                  Track Impact
                </p>
                <p className="text-xs text-gray-600">
                  See real-time updates and community outcomes
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Coming Soon Notice */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-5 mb-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl">✨</span>
            <div className="flex-1">
              <p className="text-sm font-bold text-indigo-900 mb-2">
                Exciting Features Coming Soon!
              </p>
              <ul className="space-y-1 text-xs text-indigo-800">
                <li className="flex items-start gap-1">
                  <span className="text-indigo-600">•</span>
                  <span>
                    Advanced matching algorithms for value-based connections
                  </span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-indigo-600">•</span>
                  <span>
                    Integrated payment processing for seamless support
                  </span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-indigo-600">•</span>
                  <span>Real-time impact dashboards and analytics</span>
                </li>
                <li className="flex items-start gap-1">
                  <span className="text-indigo-600">•</span>
                  <span>Direct messaging with athletes</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={handleViewDashboard}
          className="w-full py-4 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl text-base"
        >
          Explore Sponsor Dashboard
        </button>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { 
            opacity: 0;
            transform: scale(0.9);
          }
          to { 
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes bounceOnce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        .animate-bounce-once {
          animation: bounceOnce 0.6s ease-in-out;
        }
      `}</style>
    </div>
  )
}
