import { useState } from "react"
import { ArrowLeft, MapPin, Clock, Users, Star, Mail, Send } from "lucide-react"
import { projectId, publicAnonKey } from "/utils/supabase/info"
import { impactAreaClasses } from "../utils/impactAreas"

interface ResourceDetailViewProps {
  resource: {
    id: string
    title: string
    description: string
    sponsorName: string
    sponsorType: string
    resourceTypes: string[]
    location: {
      city: string
      country: string
    }
    availability: string
    capacity: string
    impactAreas: string[]
    featured: boolean
  }
  onBack: () => void
}

export function ResourceDetailView({
  resource,
  onBack,
}: ResourceDetailViewProps) {
  const [requestFormVisible, setRequestFormVisible] = useState(false)
  const [formData, setFormData] = useState({
    athleteName: "",
    athleteEmail: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmitRequest = async () => {
    if (!formData.athleteName || !formData.athleteEmail) {
      alert("Please fill in all required fields")
      return
    }

    setIsSubmitting(true)

    try {
      const requestData = {
        resource_id: resource.id,
        resource_title: resource.title,
        sponsor_name: resource.sponsorName,
        athlete_name: formData.athleteName,
        athlete_email: formData.athleteEmail,
        message: formData.message,
      }

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-289cefc2/resource-requests`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(requestData),
        },
      )

      const result = await response.json()

      if (!result.success) {
        console.error("Backend error:", result.error)
        alert("Failed to submit request. Please try again.")
        setIsSubmitting(false)
        return
      }

      console.log(
        "Resource request submitted successfully:",
        result.resourceRequest,
      )

      setIsSubmitting(false)
      setSubmitted(true)

      // Reset form after 3 seconds
      setTimeout(() => {
        setFormData({ athleteName: "", athleteEmail: "", message: "" })
        setRequestFormVisible(false)
        setSubmitted(false)
      }, 3000)
    } catch (err) {
      console.error("Error submitting resource request:", err)
      alert("An error occurred. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="backdrop-blur-md bg-white/60 border-b border-white/60 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Resources
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="backdrop-blur-md bg-white/80 rounded-3xl border border-white/70 shadow-2xl overflow-hidden">
          <div className="p-6 sm:p-8 md:p-10">
            {/* Title & Featured Badge */}
            <div className="mb-6">
              {resource.featured && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full mb-4">
                  <Star className="w-4 h-4 text-white fill-white" />
                  <span className="text-sm font-bold text-white">
                    Featured Partner
                  </span>
                </div>
              )}
              <h1 className="text-3xl sm:text-4xl font-bold mb-3 text-gray-900">
                {resource.title}
              </h1>
              <div className="flex items-center gap-3 text-gray-600">
                <p className="text-lg font-medium">{resource.sponsorName}</p>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full"></span>
                <p className="text-sm">{resource.sponsorType}</p>
              </div>
            </div>

            {/* Resource Types */}
            <div className="flex flex-wrap gap-2 mb-6">
              {resource.resourceTypes.map((type) => (
                <span
                  key={type}
                  className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold border border-indigo-200"
                >
                  {type}
                </span>
              ))}
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-3 text-gray-900">
                About this resource
              </h2>
              <p className="text-gray-700 leading-relaxed text-base">
                {resource.description}
              </p>
            </div>

            {/* Key Details */}
            <div className="mb-8 p-6 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 rounded-2xl border border-indigo-100">
              <h3 className="text-lg font-bold mb-4 text-gray-900">
                Key Details
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-gray-600">
                      Location
                    </p>
                    <p className="text-gray-900">
                      {resource.location.city}, {resource.location.country}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-sm text-gray-600">
                      Availability
                    </p>
                    <p className="text-gray-900">{resource.availability}</p>
                  </div>
                </div>
                {resource.capacity && (
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm text-gray-600">
                        Capacity
                      </p>
                      <p className="text-gray-900">{resource.capacity}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Impact Areas */}
            <div className="mb-8">
              <h3 className="text-lg font-bold mb-3 text-gray-900">
                Impact Areas
              </h3>
              <div className="flex flex-wrap gap-2">
                {resource.impactAreas.map((area) => (
                  <span
                    key={area}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold shadow-sm ${impactAreaClasses(area)}`}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Request Access Section */}
            <div className="pt-6 border-t border-gray-200">
              {!requestFormVisible ? (
                <div className="text-center">
                  <button
                    onClick={() => setRequestFormVisible(true)}
                    className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-bold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl hover:scale-[1.02]"
                  >
                    Request This Resource
                  </button>
                  <p className="text-sm text-gray-500 mt-3">
                    Connect directly with the sponsor
                  </p>
                </div>
              ) : submitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Request Sent!
                  </h3>
                  <p className="text-gray-600">
                    The sponsor will review your request and get in touch soon.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-2 text-gray-900">
                      Request Access
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Tell {resource.sponsorName} why you're interested in this
                      resource
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block font-semibold mb-2 text-sm">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={formData.athleteName}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            athleteName: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-2 text-sm">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.athleteEmail}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            athleteEmail: e.target.value,
                          })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold mb-2 text-sm">
                        Message{" "}
                        <span className="text-gray-500 font-normal">
                          (optional)
                        </span>
                      </label>
                      <textarea
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all min-h-[120px]"
                        placeholder="Tell the sponsor about your sport, impact area, and how this resource would help..."
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleSubmitRequest}
                      disabled={isSubmitting}
                      className="flex-1 py-3 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? "Sending..." : "Send Request"}
                    </button>
                    <button
                      onClick={() => setRequestFormVisible(false)}
                      className="py-3 px-6 bg-gray-100 text-gray-700 rounded-full font-semibold hover:bg-gray-200 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
