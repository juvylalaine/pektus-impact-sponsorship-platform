import { useNavigate } from "react-router"
import { useSEO } from "../utils/seo"
import { ArrowRight, ExternalLink } from "lucide-react"
import { SharedCTA } from "../components/SharedCTA"

const RUN_IMG =
  "https://images.unsplash.com/photo-1590333748338-d629e4564ad9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
const MEDAL_IMG =
  "https://images.unsplash.com/photo-1774557936653-dffe1becaf0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"
const RUGBY_IMG =
  "https://images.unsplash.com/photo-1496224027003-38fc92be458c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900"

const FIELDWORK = [
  {
    caption: "Sport's Day in Siargao",
    year: "2021",
    img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=288,fit=crop/UUk7ecjYd84tYC4l/puso-foundation-2021-DnVePoTm5Lx3nJWX.jpg",
  },
  {
    caption: "For The Kids",
    year: "2013",
    img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=288,fit=crop/UUk7ecjYd84tYC4l/ftk-2013-69y4jKli2OCGFFof.jpg",
  },
  {
    caption: "Teaching Kids at Epifanio Delos Santos Elementary School",
    year: "2012",
    img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=288,fit=crop/UUk7ecjYd84tYC4l/teaching-at-eds-2012_5-aURL4hz6FTX74YxT.jpg",
  },
  {
    caption: "Outreach with Sola Gratia and Kids of Pola, Mindoro",
    year: "2021",
    img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=288,fit=crop/UUk7ecjYd84tYC4l/pola-2021-FSGMVai3w56WmcVV.jpg",
  },
  {
    caption: "Kid's Program at Pembo Elementary School",
    year: "2017",
    img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=288,fit=crop/UUk7ecjYd84tYC4l/kids-program-2017-tSN8zeigOcLMQvxR.jpg",
  },
  {
    caption: "#MartialLove Sola Gratia Outreach in Mindanao",
    year: "2017",
    img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=288,fit=crop/UUk7ecjYd84tYC4l/mindanao-2017-martiallove-2-zoxAMud9tji0VQUD.jpg",
  },
  {
    caption: "247th NROTCU Pamaskong Handog",
    year: "2010",
    img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=288,fit=crop/UUk7ecjYd84tYC4l/247th-nrotcu-pamaskong-handog-2010-1-zh0n3xNJ7ZgBs8r0.jpg",
  },
  {
    caption: "QCX Museum Tour with Kids of Philippine Toy Library",
    year: "2017",
    img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=288,fit=crop/UUk7ecjYd84tYC4l/24kids-2-hpyzZFe2kGvO4DzJ.jpg",
  },
  {
    caption: "Gawad Kalinga",
    year: "2017",
    img: "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=288,fit=crop/UUk7ecjYd84tYC4l/gawad-kalinga-NKND6zQpUEuaaTlW.jpg",
  },
]

export function StoriesPage() {
  const navigate = useNavigate()
  useSEO({
    title: "Stories — Athletes & Communities Making an Impact",
    description:
      "Read real stories from athletes, clubs, and communities who are breaking barriers with the support of mission-driven sponsors on the Pektus platform.",
    keywords:
      "athlete stories, sports community stories, impact sponsorship stories, grassroots athlete, sports sponsorship success",
    canonical: "https://pektus.co.uk/stories",
  })

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden pt-14 md:pt-16">
        <img
          src={RUN_IMG}
          alt="Impact Stories"
          fetchpriority="high"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/75" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white leading-tight mb-4">
            Impact Stories
          </h1>
          <p className="text-white/60 text-sm italic">
            Stories will be published with athlete consent and sponsor
            transparency.
          </p>
        </div>
        <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* Coming Soon Story Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { label: "Athlete Story #1", img: RUN_IMG },
              { label: "Sponsor Story #1", img: MEDAL_IMG },
              { label: "Team Story #1", img: RUGBY_IMG },
            ].map(({ label, img }) => (
              <div
                key={label}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all"
              >
                <div className="relative h-56">
                  <img
                    src={img}
                    alt={label}
                    loading="lazy"
                    className="w-full h-full object-cover filter grayscale opacity-50 group-hover:opacity-60 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="px-5 py-2 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-gray-500 uppercase tracking-widest">
                      Coming Soon
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-bold text-gray-700">{label}</p>
                  <p className="text-gray-400 text-sm mt-1">
                    Stories will be shared with full athlete consent and sponsor
                    transparency.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder's Fieldwork */}
      <section className="py-20 bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-4xl font-extrabold mb-3">
              Founder's Fieldwork
            </h2>
            <p className="text-white/60 text-lg max-w-3xl leading-relaxed">
              Some community work prior to Pektus — sharing lived experience and
              the real-world context behind the platform.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FIELDWORK.map(({ caption, year, img }) => (
              <div
                key={caption + year}
                className="group relative rounded-2xl overflow-hidden"
              >
                <img
                  src={img}
                  alt={caption}
                  loading="lazy"
                  className="w-full h-64 object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-white font-bold text-sm leading-tight">
                    {caption}
                  </p>
                  <p className="text-white/50 text-xs mt-1">{year}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href="https://juvydora.wixsite.com/vibe/mission"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
            >
              More Founder's Fieldwork &amp; Outreach
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      <SharedCTA />
    </div>
  )
}
