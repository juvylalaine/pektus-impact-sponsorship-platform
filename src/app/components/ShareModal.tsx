import { useState, useRef } from "react"
import {
  X,
  Share2,
  Download,
  Copy,
  Check,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react"
import { toPng } from "html-to-image"
import { ShareCard } from "./ShareCard"

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  athlete: {
    name: string
    sport: string
    level: string
    location: string
    values: string[]
    supportGoal: string
    slug: string
    role: string
    communityImpact?: string
    currencyCode?: string
    travelAmount?: number | null
    equipmentAmount?: number | null
    trainingNutritionAmount?: number | null
    competitionFeesAmount?: number | null
  }
  mode?: "live" | "demo"
}

export function ShareModal({
  isOpen,
  onClose,
  athlete,
  mode = "live",
}: ShareModalProps) {
  const [copied, setCopied] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const shareCardRef = useRef<HTMLDivElement>(null)

  if (!isOpen) return null

  const rolePrefix =
    athlete.role === "Team/Club"
      ? "t"
      : athlete.role === "Community"
        ? "c"
        : "a"
  const profileUrl = `${window.location.origin}${
    mode === "demo" ? "/demo" : ""
  }/${rolePrefix}/${athlete.slug}`

  const handleCopyLink = async () => {
    try {
      // Try modern Clipboard API first
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(profileUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      } else {
        // Fallback for browsers that don't support Clipboard API
        copyToClipboardFallback(profileUrl)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }
    } catch (err) {
      // If modern API fails, use fallback
      console.log("Using fallback copy method")
      copyToClipboardFallback(profileUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  // Fallback method for copying text
  const copyToClipboardFallback = (text: string) => {
    const textarea = document.createElement("textarea")
    textarea.value = text
    textarea.style.position = "fixed"
    textarea.style.opacity = "0"
    textarea.style.pointerEvents = "none"
    document.body.appendChild(textarea)
    textarea.focus()
    textarea.select()

    try {
      document.execCommand("copy")
    } catch (err) {
      console.error("Fallback copy failed:", err)
    }

    textarea.remove()
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: shareText,
          url: profileUrl,
        })
      } catch (err) {
        // User cancelled or error occurred
        console.error("Share failed:", err)
      }
    } else {
      // Fallback to copy
      handleCopyLink()
    }
  }

  const handleDownloadImage = async () => {
    if (!shareCardRef.current) return

    setIsDownloading(true)
    try {
      const dataUrl = await toPng(shareCardRef.current, {
        quality: 1,
        pixelRatio: 2,
        backgroundColor: "#ffffff",
      })

      const link = document.createElement("a")
      link.download = `${athlete.slug}-pektus-profile.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error("Failed to download image:", err)
      alert("Failed to download image. Please try again.")
    } finally {
      setIsDownloading(false)
    }
  }

  const roleText =
    athlete.role === "Team/Club"
      ? "team"
      : athlete.role === "Community"
        ? "programme"
        : "athlete"
  const shareText = `Check out ${athlete.name}'s profile on Pektus - ${athlete.sport} ${roleText} making an impact in ${athlete.location}`
  const shareTitle = `${athlete.name} - Pektus Profile`

  const handleLinkedInShare = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(profileUrl)}`
    window.open(url, "_blank", "width=600,height=600")
  }

  const handleTwitterShare = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(profileUrl)}`
    window.open(url, "_blank", "width=600,height=600")
  }

  const handleFacebookShare = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(profileUrl)}`
    window.open(url, "_blank", "width=600,height=600")
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4">
      <div className="relative w-full max-w-3xl bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-2xl sm:rounded-3xl shadow-2xl max-h-[95vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="sticky top-2 sm:top-4 right-2 sm:right-4 float-right z-10 p-1.5 sm:p-2 bg-white hover:bg-gray-100 rounded-full transition-colors shadow-lg"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
        </button>

        <div className="p-4 sm:p-6 md:p-8 pt-2 sm:pt-4">
          {/* Header */}
          <div className="text-center mb-4 sm:mb-6 md:mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl sm:rounded-2xl mb-3 sm:mb-4 shadow-lg">
              <Share2 className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-white" />
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-1 sm:mb-2">
              Share Profile
            </h2>
            <p className="text-sm sm:text-base text-gray-600">
              Share this impact profile on social media
            </p>
          </div>

          {/* Share Card Preview */}
          <div ref={shareCardRef} className="mb-4 sm:mb-6 md:mb-8">
            <ShareCard
              name={athlete.name}
              sport={athlete.sport}
              level={athlete.level}
              location={athlete.location}
              impactAreas={athlete.values}
              supportGoal={athlete.supportGoal}
              profileUrl={profileUrl}
              role={athlete.role}
              communityImpact={athlete.communityImpact}
              currencyCode={athlete.currencyCode}
              travelAmount={athlete.travelAmount || undefined}
              equipmentAmount={athlete.equipmentAmount || undefined}
              trainingNutritionAmount={
                athlete.trainingNutritionAmount || undefined
              }
              competitionFeesAmount={athlete.competitionFeesAmount || undefined}
            />
          </div>

          {/* Action Buttons */}
          <div className="space-y-2 sm:space-y-3">
            {/* Social Media Sharing Buttons */}
            <div className="mb-3 sm:mb-4">
              <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-2 sm:mb-3">
                Share directly to:
              </p>
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {/* LinkedIn */}
                <button
                  onClick={handleLinkedInShare}
                  className="flex flex-col items-center justify-center gap-1 sm:gap-2 p-2 sm:p-3 md:p-4 bg-[#0A66C2] hover:bg-[#004182] text-white rounded-lg sm:rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="text-[10px] sm:text-xs font-semibold">
                    LinkedIn
                  </span>
                </button>

                {/* Twitter */}
                <button
                  onClick={handleTwitterShare}
                  className="flex flex-col items-center justify-center gap-1 sm:gap-2 p-2 sm:p-3 md:p-4 bg-[#1DA1F2] hover:bg-[#0d8bd9] text-white rounded-lg sm:rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  <Twitter className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="text-[10px] sm:text-xs font-semibold">
                    Twitter
                  </span>
                </button>

                {/* Facebook */}
                <button
                  onClick={handleFacebookShare}
                  className="flex flex-col items-center justify-center gap-1 sm:gap-2 p-2 sm:p-3 md:p-4 bg-[#1877F2] hover:bg-[#0d65d9] text-white rounded-lg sm:rounded-xl transition-all shadow-md hover:shadow-lg"
                >
                  <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="text-[10px] sm:text-xs font-semibold">
                    Facebook
                  </span>
                </button>
              </div>
              <p className="text-[10px] sm:text-xs text-gray-500 mt-2 sm:mt-3 text-center">
                For Instagram, download the image below and share it to your
                story or feed
              </p>
            </div>

            {/* Native Share Button (shows on mobile) */}
            {navigator.share && (
              <button
                onClick={handleNativeShare}
                className="w-full py-3 sm:py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-sm sm:text-base font-semibold rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
                Share via...
              </button>
            )}

            {/* Copy Link Button */}
            <button
              onClick={handleCopyLink}
              className="w-full py-3 sm:py-4 bg-white hover:bg-gray-50 border-2 border-indigo-600 text-indigo-600 text-sm sm:text-base font-semibold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base">Link Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base">
                    Copy Profile Link
                  </span>
                </>
              )}
            </button>

            {/* Download Image Button */}
            <button
              onClick={handleDownloadImage}
              disabled={isDownloading}
              className={`w-full py-3 sm:py-4 text-sm sm:text-base font-semibold rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 ${
                isDownloading
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700"
              }`}
            >
              <Download className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="text-sm sm:text-base">
                {isDownloading ? "Generating..." : "Download Image"}
              </span>
            </button>
          </div>

          {/* URL Display */}
          <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-white/80 rounded-xl border border-gray-200">
            <p className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Profile URL
            </p>
            <p className="text-xs sm:text-sm font-mono text-gray-700 break-all">
              {profileUrl}
            </p>
          </div>

          {/* Social Media Tips */}
          <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-indigo-50 rounded-xl border border-indigo-200">
            <p className="text-xs sm:text-sm font-semibold text-indigo-900 mb-1.5 sm:mb-2">
              Sharing tips
            </p>
            <ul className="text-xs sm:text-sm text-indigo-700 space-y-0.5 sm:space-y-1">
              <li>
                • Download the image and share on Instagram, Twitter, or
                LinkedIn
              </li>
              <li>• Copy the link to share in emails or messages</li>
              <li>• Tag @Pektus to help us amplify your story</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
