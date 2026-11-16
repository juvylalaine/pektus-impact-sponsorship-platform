import {
  ArrowRight,
  CheckCircle2,
  Users,
  Target,
  Heart,
  TrendingUp,
} from "lucide-react"
import { IMPACT_AREAS, IMPACT_AREA_GRADIENTS } from "../utils/impactAreas"

interface HomepageProps {
  onNavigateToAthletes: () => void
  onNavigateToSponsors: () => void
}

export function Homepage({
  onNavigateToAthletes,
  onNavigateToSponsors,
}: HomepageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 pt-20 pb-32">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-indigo-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-pink-200/30 to-orange-200/30 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div>
              <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-6">
                🏆 Unlock Access. Protect Potential.
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Connecting athletes with{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  transparent sponsorship
                </span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Pektus connects sponsors with grassroots and emerging athletes
                through values-aligned partnerships and transparent support.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onNavigateToAthletes}
                  className="group px-8 py-4 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all font-bold text-lg shadow-lg hover:shadow-xl hover:scale-105 flex items-center gap-2"
                >
                  I need support
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={onNavigateToSponsors}
                  className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-900 rounded-full hover:border-indigo-600 hover:text-indigo-600 transition-all font-bold text-lg shadow-sm hover:shadow-md"
                >
                  I want to give support
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-3xl font-bold text-indigo-600 mb-1">
                    X0,000+
                  </div>
                  <div className="text-sm text-gray-600">
                    Athletes Supported
                  </div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-indigo-600 mb-1">
                    £X.XM
                  </div>
                  <div className="text-sm text-gray-600">Total Funding</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-indigo-600 mb-1">
                    XX+
                  </div>
                  <div className="text-sm text-gray-600">Sports Covered</div>
                </div>
              </div>
            </div>

            {/* Right: Athlete Collage */}
            <div className="relative h-[500px] hidden lg:block">
              <div className="absolute top-0 left-0 w-48 h-48 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <div className="w-full h-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center">
                  <Users className="w-16 h-16 text-white" />
                </div>
              </div>
              <div className="absolute top-12 right-12 w-56 h-56 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <div className="w-full h-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center">
                  <Target className="w-20 h-20 text-white" />
                </div>
              </div>
              <div className="absolute bottom-24 left-20 w-44 h-44 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <div className="w-full h-full bg-gradient-to-br from-pink-400 to-orange-400 flex items-center justify-center">
                  <Heart className="w-16 h-16 text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 right-24 w-52 h-52 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <div className="w-full h-full bg-gradient-to-br from-orange-400 to-indigo-400 flex items-center justify-center">
                  <TrendingUp className="w-18 h-18 text-white" />
                </div>
              </div>
              {/* Support Badge */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 backdrop-blur-md bg-white/90 rounded-2xl p-6 shadow-2xl border border-white/70">
                <div className="text-center">
                  <div className="text-4xl font-bold text-indigo-600 mb-1">
                    X0,000+
                  </div>
                  <div className="text-sm text-gray-600 font-semibold">
                    Athletes Empowered
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sports Marquee */}
        <div className="mt-16 overflow-hidden">
          <div className="backdrop-blur-sm bg-white/60 py-4 border-y border-white/50">
            <p className="text-white/80 mt-6 text-sm">
              Aligned with the principles and priorities of
            </p>
            <div className="flex gap-8 animate-marquee whitespace-nowrap">
              {[
                "Sport England",
                "Women's Sport Trust",
                "UN Sustainable Development Goals",
                "Grassroots Sport",
                "Sport England",
                "Women's Sport Trust",
              ].map((sport, index) => (
                <span key={index} className="text-gray-600 font-medium text-sm">
                  {sport}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How Pektus Works */}
      <section
        id="how-it-works"
        className="py-20 bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              How Pektus Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A simple, transparent process connecting athletes and responsible
              sponsors.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Athletes Card */}
            <div className="backdrop-blur-md bg-white/80 rounded-3xl p-8 border border-white/70 shadow-xl hover:shadow-2xl transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">For Athletes & Teams</h3>
              <p className="text-gray-600 mb-6">
                Create an impact profile to share your story, support needs, and
                community impact.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    No follower count requirements
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    Direct connection with sponsors
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-indigo-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    Share your community work
                  </span>
                </li>
              </ul>
              <button
                onClick={onNavigateToAthletes}
                className="w-full py-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors font-semibold"
              >
                I need support
              </button>
            </div>

            {/* Sponsors Card */}
            <div className="backdrop-blur-md bg-white/80 rounded-3xl p-8 border border-white/70 shadow-xl hover:shadow-2xl transition-all group">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">For Sponsors</h3>
              <p className="text-gray-600 mb-6">
                Discover athletes aligned with your values and support their
                journey.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Values-based matching</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    Transparent impact tracking
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">
                    Support grassroots talent
                  </span>
                </li>
              </ul>
              <button
                onClick={onNavigateToSponsors}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full hover:from-purple-700 hover:to-pink-700 transition-all font-semibold"
              >
                I want to give support
              </button>
            </div>
          </div>

          <p className="text-center text-gray-600 mt-12 text-lg">
            Supporting grassroots, women's, and underserved sports.
          </p>
        </div>
      </section>

      {/* Why Pektus Exists */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Image Placeholder */}
            <div className="relative h-[400px] rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 flex items-center justify-center">
                <Target className="w-32 h-32 text-white/50" />
              </div>
            </div>

            {/* Right: Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Why Pektus Exists
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Talent is everywhere — but{" "}
                <span className="font-bold text-gray-900">sponsorship</span> is
                concentrated in the most visible sports. Pektus exists to create
                fair, transparent sponsorship opportunities for grassroots and
                underserved athletes.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">
                      Ethical sponsorship matching
                    </div>
                    <div className="text-sm text-gray-600">
                      Values-aligned partnerships
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">
                      Transparent funding progress
                    </div>
                    <div className="text-sm text-gray-600">
                      Clear impact tracking
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">
                      Focus on grassroots sport
                    </div>
                    <div className="text-sm text-gray-600">
                      Supporting underserved talent
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <div className="font-semibold text-gray-900 mb-1">
                      Measurable community impact
                    </div>
                    <div className="text-sm text-gray-600">
                      Real-world results
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Beyond Sport */}
      <section
        id="impact"
        className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Impact Beyond Sport
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pektus aligns sponsorship with real-world impact. 🌟
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {IMPACT_AREAS.map((area) => (
              <div
                key={area}
                className="backdrop-blur-md bg-white/80 rounded-2xl p-6 border border-white/70 shadow-lg hover:shadow-xl transition-all text-center group hover:scale-105"
              >
                <div
                  className={`w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br ${IMPACT_AREA_GRADIENTS[area]} flex items-center justify-center group-hover:rotate-6 transition-transform`}
                >
                  <CheckCircle2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-bold text-sm text-gray-900">{area}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Build the Future of Fair Sponsorship
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Pektus is more than a platform. It's a movement for fairness in
            sport.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={onNavigateToAthletes}
              className="px-8 py-4 bg-white text-indigo-600 rounded-full hover:bg-gray-100 transition-all font-bold text-lg shadow-lg"
            >
              I need support
            </button>
            <button
              onClick={onNavigateToSponsors}
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full hover:bg-white/10 transition-all font-bold text-lg"
            >
              I want to give support
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
