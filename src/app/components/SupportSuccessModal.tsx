import { useNavigate } from "react-router"

interface SupportSuccessModalProps {
  isOpen: boolean
  onClose: () => void
  athleteName: string
  athleteSlug: string
  amount: number
  category: string
  demo?: boolean
}

export function SupportSuccessModal({
  isOpen,
  onClose,
  athleteName,
  athleteSlug,
  amount,
  category,
  demo = false,
}: SupportSuccessModalProps) {
  const navigate = useNavigate()

  if (!isOpen) return null

  const handleViewProfile = () => {
    onClose()
    navigate(`${demo ? "/demo" : ""}/a/${athleteSlug}`)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSupportOthers = () => {
    onClose()
    navigate(demo ? "/demo/sponsor/dashboard" : "/community")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full p-8 relative shadow-2xl animate-scaleIn">
        {/* Success Icon */}
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
          <svg
            className="w-10 h-10 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-3">
          {demo ? "Demo completed" : "Interest recorded"}
        </h2>

        {/* Message */}
        <p className="text-gray-600 text-center mb-6 leading-relaxed">
          {demo
            ? "You previewed an expression of interest for "
            : "Your interest to support "}
          <span className="font-semibold text-gray-900">{athleteName}</span>{" "}
          with <span className="font-semibold text-indigo-600">£{amount}</span>{" "}
          for <span className="font-semibold text-gray-900">{category}</span>{" "}
          has been logged in their profile.
        </p>

        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-6">
          <p className="text-sm text-indigo-900 text-center">
            {demo
              ? "Nothing was submitted, no email was sent, and live funding totals were not changed."
              : "We'll connect you directly to arrange support and keep this activity in your dashboard."}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleViewProfile}
            className="w-full py-3.5 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            View Profile
          </button>

          <button
            onClick={handleSupportOthers}
            className="w-full py-3.5 rounded-full bg-white border-2 border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 hover:border-gray-300 transition-all"
          >
            Support Other Athletes
          </button>
        </div>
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
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}
