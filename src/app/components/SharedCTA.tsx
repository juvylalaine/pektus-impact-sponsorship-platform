import { useNavigate } from "react-router"
import imgSharedCta from "@/imports/HomeRevamped-2/8bf4ff04d6bd6332d3673d560962f72435e88d7c.png"
import { usePilotModal } from "../context/PilotModalContext"

export function SharedCTA() {
  const { openPilotModal } = usePilotModal()
  const navigate = useNavigate()

  return (
    <section className="relative w-full overflow-hidden">
      <img
        src={imgSharedCta}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(10,10,20,0.95)] via-[rgba(30,26,77,0.9)] to-[rgba(10,10,20,0.95)]" />
      <div className="relative z-10 flex flex-col items-center text-center px-5 sm:px-8 py-24 sm:py-28">
        <p className="font-bold text-[#f5c518] text-[12px] tracking-[1.2px] uppercase mb-4">
          THE FUTURE OF SPONSORSHIP
        </p>
        <h2 className="font-extrabold text-white text-[clamp(2rem,5vw,3rem)] leading-[1.15] tracking-[-0.85px] uppercase mb-4 max-w-[720px]">
          Talent is everywhere.
          <br />
          Opportunity should be too.
        </h2>
        <p className="font-normal italic text-[rgba(255,255,255,0.6)] text-[18px] leading-[28px] tracking-[-0.44px] mb-8 max-w-[720px]">
          Pektus is building a research-led model for transparent, measurable
          sponsorship—starting in Leeds and designed to scale. If you believe
          sport should reward potential as much as visibility, we'd love to
          build it with you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <button
            onClick={() => openPilotModal()}
            className="flex items-center justify-center gap-2 h-[60px] px-8 rounded-full bg-[#4f39f6] text-white font-bold text-[16px] shadow-[0px_20px_12.5px_rgba(49,44,133,0.5)] hover:bg-[#4030d6] transition-colors"
          >
            Join the Pilot
            <svg className="size-[16px]" fill="none" viewBox="0 0 16 16">
              <path
                d="M3.33333 8H12.6667"
                stroke="white"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.33333"
              />
              <path
                d="M8 3.33333L12.6667 8L8 12.6667"
                stroke="white"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.33333"
              />
            </svg>
          </button>
          <a
            href="https://zenodo.org/search?q=metadata.creators.person_or_org.name%3A%22Agarpao%2C%20Juvy%20Lalaine%22&l=list&p=1&s=10&sort=bestmatch"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center h-[60px] px-8 rounded-full border-2 border-[rgba(255,255,255,0.3)] text-white font-bold text-[16px] hover:border-[rgba(255,255,255,0.6)] transition-colors"
          >
            Read our Research
          </a>
        </div>
        <p className="font-normal italic text-[rgba(255,255,255,0.6)] text-[18px] leading-[28px]">
          Built with athletes • Guided by research • Measured through impact
        </p>
      </div>
    </section>
  )
}
