import svgPaths from "./svg-0bcsjhnob3"
import imgImagePektus from "./bdd44c8a8f8812e19c5ddb6bcb1f819a63d6ec3c.png"

function ImagePektus() {
  return (
    <div
      className="relative rounded-bl-[6px] rounded-tr-[6px] shrink-0 size-[36px]"
      data-name="Image (Pektus)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[6px] rounded-tr-[6px] size-full"
        src={imgImagePektus}
      />
    </div>
  )
}

function LogoGroup() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0"
      data-name="logo-group"
    >
      <ImagePektus />
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[18px] text-white whitespace-nowrap">
        PEKTUS
      </p>
    </div>
  )
}

function Frame1() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 w-full"
      data-name="Frame"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] relative shrink-0 text-[32px] text-white w-full">
        Help shape the future of fair sponsorship.
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[#94a3b8] text-[15px] w-full">
        Join our exclusive pilot program and work alongside industry pioneers to
        build a transparent, value-driven sport ecosystem.
      </p>
    </div>
  )
}

function Sparkles() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="sparkles">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g clipPath="url(#clip0_6262_2043)" id="sparkles">
          <path
            d={svgPaths.pc53a880}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_2043">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function BenefitIcon() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[18px]"
      data-name="benefit-icon"
    >
      <Sparkles />
    </div>
  )
}

function IconContainer() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex flex-col items-center justify-center relative rounded-[18px] shrink-0 size-[36px]"
      data-name="icon-container"
    >
      <BenefitIcon />
    </div>
  )
}

function Frame3() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="Frame"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[15px] text-white w-full">
        Be a Founding Participant
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#94a3b8] text-[13px] w-full">
        Secure early status, earn foundation rewards, and shape core features.
      </p>
    </div>
  )
}

function BenefitBeAFoundingParticipant() {
  return (
    <div
      className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"
      data-name="benefit-be-a-founding-participant"
    >
      <IconContainer />
      <Frame3 />
    </div>
  )
}

function Sliders() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="sliders">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="sliders">
          <path
            d={svgPaths.p3bb95680}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function BenefitIcon1() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[18px]"
      data-name="benefit-icon"
    >
      <Sliders />
    </div>
  )
}

function IconContainer1() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex flex-col items-center justify-center relative rounded-[18px] shrink-0 size-[36px]"
      data-name="icon-container"
    >
      <BenefitIcon1 />
    </div>
  )
}

function Frame4() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="Frame"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[15px] text-white w-full">
        Shape Real Impact
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#94a3b8] text-[13px] w-full">
        Guide the governance models that secure long-term value for sports.
      </p>
    </div>
  )
}

function BenefitShapeRealImpact() {
  return (
    <div
      className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"
      data-name="benefit-shape-real-impact"
    >
      <IconContainer1 />
      <Frame4 />
    </div>
  )
}

function ShieldCheck() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="shield-check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="shield-check">
          <path
            d={svgPaths.p45959d0}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function BenefitIcon2() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[18px]"
      data-name="benefit-icon"
    >
      <ShieldCheck />
    </div>
  )
}

function IconContainer2() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex flex-col items-center justify-center relative rounded-[18px] shrink-0 size-[36px]"
      data-name="icon-container"
    >
      <BenefitIcon2 />
    </div>
  )
}

function Frame5() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="Frame"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[15px] text-white w-full">
        Built on Trust
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#94a3b8] text-[13px] w-full">
        Enjoy military-grade data protection, safety-first protocols, and strict
        compliance.
      </p>
    </div>
  )
}

function BenefitBuiltOnTrust() {
  return (
    <div
      className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"
      data-name="benefit-built-on-trust"
    >
      <IconContainer2 />
      <Frame5 />
    </div>
  )
}

function Globe() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="globe">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g clipPath="url(#clip0_6262_2022)" id="globe">
          <path
            d={svgPaths.p3b306c80}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_2022">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function BenefitIcon3() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[18px]"
      data-name="benefit-icon"
    >
      <Globe />
    </div>
  )
}

function IconContainer3() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex flex-col items-center justify-center relative rounded-[18px] shrink-0 size-[36px]"
      data-name="icon-container"
    >
      <BenefitIcon3 />
    </div>
  )
}

function Frame6() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="Frame"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[15px] text-white w-full">
        Start Local, Scale Global
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#94a3b8] text-[13px] w-full">
        Begin pilot tracks in regional hubs before launching international
        campaigns.
      </p>
    </div>
  )
}

function BenefitStartLocalScaleGlobal() {
  return (
    <div
      className="content-stretch flex gap-[16px] items-start relative shrink-0 w-full"
      data-name="benefit-start-local,-scale-global"
    >
      <IconContainer3 />
      <Frame6 />
    </div>
  )
}

function Frame2() {
  return (
    <div
      className="content-stretch flex flex-col gap-[28px] items-start relative shrink-0 w-full"
      data-name="Frame"
    >
      <BenefitBeAFoundingParticipant />
      <BenefitShapeRealImpact />
      <BenefitBuiltOnTrust />
      <BenefitStartLocalScaleGlobal />
    </div>
  )
}

function Frame() {
  return (
    <div
      className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full"
      data-name="Frame"
    >
      <LogoGroup />
      <Frame1 />
      <Frame2 />
    </div>
  )
}

function LockKeyhole() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="lock-keyhole">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g clipPath="url(#clip0_6262_2025)" id="lock-keyhole">
          <path
            d={svgPaths.p2d1e0d00}
            id="Vector"
            stroke="var(--stroke-0, #94A3B8)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_2025">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function Lock() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[14px]"
      data-name="lock"
    >
      <LockKeyhole />
    </div>
  )
}

function SecurityNote() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full"
      data-name="security-note"
    >
      <Lock />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#94a3b8] text-[12px]">
        Your data is encrypted and kept strictly confidential.
      </p>
    </div>
  )
}

function LeftPanel() {
  return (
    <div
      className="bg-gradient-to-b content-stretch flex flex-col from-[#160b26] h-[908px] items-start justify-between p-[48px] relative shrink-0 to-[#50298c] w-[440px]"
      data-name="left-panel"
    >
      <Frame />
      <SecurityNote />
    </div>
  )
}

function X() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="x">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="x">
          <path
            d={svgPaths.p26740b90}
            id="Vector"
            stroke="var(--stroke-0, #475569)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Close() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[14px]"
      data-name="close"
    >
      <X />
    </div>
  )
}

function CloseBtn() {
  return (
    <button
      className="bg-[#f8fafc] content-stretch cursor-pointer flex flex-col items-center justify-center relative rounded-[14px] shrink-0 size-[28px]"
      data-name="close-btn"
    >
      <Close />
    </button>
  )
}

function Frame8() {
  return (
    <div
      className="content-stretch flex items-center justify-between relative shrink-0 w-full"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[24px] whitespace-nowrap">
        Join the Pektus Pilot
      </p>
      <CloseBtn />
    </div>
  )
}

function Frame7() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full"
      data-name="Frame"
    >
      <Frame8 />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.4] not-italic relative shrink-0 text-[#475569] text-[14px] w-full">
        Tell us a little about yourself so we can connect you with the right
        pilot track.
      </p>
    </div>
  )
}

function Frame11() {
  return (
    <div
      className="absolute bg-[#6366f1] left-[3.5px] rounded-[4px] size-[8px] top-[3.5px]"
      data-name="Frame"
    />
  )
}

function Frame10() {
  return (
    <div
      className="absolute bg-[#eef2ff] border-[#6366f1] border-[1.5px] border-solid left-0 overflow-clip rounded-[9px] size-[18px] top-[-1px]"
      data-name="Frame"
    >
      <Frame11 />
    </div>
  )
}

function Frame12() {
  return (
    <div
      className="absolute bg-white border-[#cbd5e1] border-[1.5px] border-solid left-[282px] rounded-[9px] size-[18px] top-[-1px]"
      data-name="Frame"
    />
  )
}

function Frame13() {
  return (
    <div
      className="absolute bg-white border-[#cbd5e1] border-[1.5px] border-solid left-0 rounded-[9px] size-[18px] top-[52px]"
      data-name="Frame"
    />
  )
}

function Frame14() {
  return (
    <div
      className="absolute bg-white border-[#cbd5e1] border-[1.5px] border-solid left-[282px] rounded-[9px] size-[18px] top-[52px]"
      data-name="Frame"
    />
  )
}

function Frame15() {
  return (
    <div
      className="absolute bg-white border-[#cbd5e1] border-[1.5px] border-solid left-0 rounded-[9px] size-[18px] top-[105px]"
      data-name="Frame"
    />
  )
}

function Frame16() {
  return (
    <div
      className="absolute bg-white border-[#cbd5e1] border-[1.5px] border-solid left-[282px] rounded-[9px] size-[18px] top-[105px]"
      data-name="Frame"
    />
  )
}

function RoleGrid() {
  return (
    <div
      className="absolute h-[139px] left-0 top-[21px] w-[544px]"
      data-name="role-grid"
    >
      <Frame10 />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] left-[28px] not-italic text-[#4338ca] text-[13px] top-0 w-[234px]">
        Athlete
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.5] left-[28px] not-italic text-[11px] text-[rgba(99,102,241,0.75)] top-[19px] w-[234px]">
        Seeking opportunities and sponsorship
      </p>
      <Frame12 />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] left-[310px] not-italic text-[#0f172a] text-[13px] top-0 w-[234px]">
        Club / Team
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.5] left-[310px] not-italic text-[#64748b] text-[11px] top-[19px] w-[234px]">
        Supporting athletes and communities
      </p>
      <Frame13 />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] left-[28px] not-italic text-[#0f172a] text-[13px] top-[53px] w-[234px]">
        Sports Professional
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.5] left-[28px] not-italic text-[#64748b] text-[11px] top-[72px] w-[234px]">
        Coach, official or sport practitioner
      </p>
      <Frame14 />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] left-[310px] not-italic text-[#0f172a] text-[13px] top-[53px] w-[234px]">
        Organisation / Foundation
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.5] left-[310px] not-italic text-[#64748b] text-[11px] top-[72px] w-[234px]">
        Education, charity and sport organisations
      </p>
      <Frame15 />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] left-[28px] not-italic text-[#0f172a] text-[13px] top-[106px] w-[234px]">
        Sponsor / Business
      </p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.5] left-[28px] not-italic text-[#64748b] text-[11px] top-[125px] w-[234px]">
        Funding athletes and creating impact
      </p>
      <Frame16 />
      <p className="[word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] left-[310px] not-italic text-[#0f172a] text-[13px] top-[106px] w-[234px]">{`Community & Supporters`}</p>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.5] left-[310px] not-italic text-[#64748b] text-[11px] top-[125px] w-[234px]">
        Parents, volunteers, mentors and supporters
      </p>
    </div>
  )
}

function Frame9() {
  return (
    <div className="h-[160px] relative shrink-0 w-full" data-name="Frame">
      <p className="[word-break:break-word] absolute font-['Inter:Bold',sans-serif] font-bold leading-[normal] left-0 not-italic text-[#475569] text-[11px] top-0 uppercase w-[544px]">
        Who best describes you?
      </p>
      <RoleGrid />
    </div>
  )
}

function Frame19() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold gap-[2px] items-center leading-[normal] not-italic relative shrink-0 text-[12px] whitespace-nowrap"
      data-name="Frame"
    >
      <p className="relative shrink-0 text-[#0f172a]">Full Name</p>
      <p className="relative shrink-0 text-[#ef4444]">*</p>
    </div>
  )
}

function Frame20() {
  return (
    <div
      className="bg-[#f8fafc] h-[42px] relative rounded-[8px] shrink-0 w-full"
      data-name="Frame"
    >
      <div
        aria-hidden
        className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[14px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#475569] text-[14px]">
            e.g. Sarah Jenkins
          </p>
        </div>
      </div>
    </div>
  )
}

function Frame18() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-start justify-self-stretch relative self-stretch shrink-0"
      data-name="Frame"
    >
      <Frame19 />
      <Frame20 />
    </div>
  )
}

function Frame22() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold gap-[2px] items-center leading-[normal] not-italic relative shrink-0 text-[12px] whitespace-nowrap"
      data-name="Frame"
    >
      <p className="relative shrink-0 text-[#0f172a]">Email Address</p>
      <p className="relative shrink-0 text-[#ef4444]">*</p>
    </div>
  )
}

function Frame23() {
  return (
    <div
      className="bg-[#f8fafc] h-[42px] relative rounded-[8px] shrink-0 w-full"
      data-name="Frame"
    >
      <div
        aria-hidden
        className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[14px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#475569] text-[14px]">
            e.g. sarah@example.com
          </p>
        </div>
      </div>
    </div>
  )
}

function Frame21() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-start justify-self-stretch relative self-stretch shrink-0"
      data-name="Frame"
    >
      <Frame22 />
      <Frame23 />
    </div>
  )
}

function Frame25() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold gap-[2px] items-center leading-[normal] not-italic relative shrink-0 text-[12px] whitespace-nowrap"
      data-name="Frame"
    >
      <p className="relative shrink-0 text-[#0f172a]">Your Role</p>
      <p className="relative shrink-0 text-[#ef4444]">*</p>
    </div>
  )
}

function ChevronDown1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="chevron-down">
          <path
            d="M4 6L8 10L12 6"
            id="Vector"
            stroke="var(--stroke-0, #475569)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function ChevronDown() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]"
      data-name="chevron-down"
    >
      <ChevronDown1 />
    </div>
  )
}

function Frame26() {
  return (
    <div
      className="bg-[#f8fafc] h-[42px] relative rounded-[8px] shrink-0 w-full"
      data-name="Frame"
    >
      <div
        aria-hidden
        className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[14px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#475569] text-[14px]">
            Please select your role
          </p>
          <ChevronDown />
        </div>
      </div>
    </div>
  )
}

function Frame24() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-start justify-self-stretch relative self-stretch shrink-0"
      data-name="Frame"
    >
      <Frame25 />
      <Frame26 />
    </div>
  )
}

function Frame28() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[12px] whitespace-nowrap">
        LinkedIn / Website / Club Profile (optional)
      </p>
    </div>
  )
}

function Frame29() {
  return (
    <div
      className="bg-[#f8fafc] h-[42px] relative rounded-[8px] shrink-0 w-full"
      data-name="Frame"
    >
      <div
        aria-hidden
        className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[14px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#475569] text-[14px]">{`e.g. https://club.co.uk`}</p>
        </div>
      </div>
    </div>
  )
}

function Frame27() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-start justify-self-stretch relative self-stretch shrink-0"
      data-name="Frame"
    >
      <Frame28 />
      <Frame29 />
    </div>
  )
}

function Frame31() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold gap-[2px] items-center leading-[normal] not-italic relative shrink-0 text-[12px] whitespace-nowrap"
      data-name="Frame"
    >
      <p className="relative shrink-0 text-[#0f172a]">Where are you based?</p>
      <p className="relative shrink-0 text-[#ef4444]">*</p>
    </div>
  )
}

function ChevronDown3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="chevron-down">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="chevron-down">
          <path
            d="M4 6L8 10L12 6"
            id="Vector"
            stroke="var(--stroke-0, #475569)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function ChevronDown2() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[16px]"
      data-name="chevron-down"
    >
      <ChevronDown3 />
    </div>
  )
}

function Frame32() {
  return (
    <div
      className="bg-[#f8fafc] h-[42px] relative rounded-[8px] shrink-0 w-full"
      data-name="Frame"
    >
      <div
        aria-hidden
        className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[14px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#475569] text-[14px]">
            Please select your role
          </p>
          <ChevronDown2 />
        </div>
      </div>
    </div>
  )
}

function Frame30() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-start justify-self-stretch relative self-stretch shrink-0"
      data-name="Frame"
    >
      <Frame31 />
      <Frame32 />
    </div>
  )
}

function Frame34() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[12px] whitespace-nowrap">
        What sport/s are you most involved in?
      </p>
    </div>
  )
}

function Frame35() {
  return (
    <div
      className="bg-[#f8fafc] h-[42px] relative rounded-[8px] shrink-0 w-full"
      data-name="Frame"
    >
      <div
        aria-hidden
        className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[14px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#475569] text-[14px]">
            e.g. Athletics
          </p>
        </div>
      </div>
    </div>
  )
}

function Frame33() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-start justify-self-stretch relative self-stretch shrink-0"
      data-name="Frame"
    >
      <Frame34 />
      <Frame35 />
    </div>
  )
}

function Frame17() {
  return (
    <div
      className="gap-x-[16px] gap-y-[16px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] h-[221px] relative shrink-0 w-full"
      data-name="Frame"
    >
      <Frame18 />
      <Frame21 />
      <Frame24 />
      <Frame27 />
      <Frame30 />
      <Frame33 />
    </div>
  )
}

function PillFindFunding() {
  return (
    <div
      className="absolute drop-shadow-[0px_3px_4px_rgba(109,40,217,0.25)] h-[34px] left-0 rounded-[50px] text-[13px] text-white top-[24px] w-[121px]"
      style={{
        backgroundImage:
          "linear-gradient(-15.6949deg, rgb(109, 40, 217) 14.645%, rgb(88, 46, 191) 85.355%)",
      }}
      data-name="pill-Find funding"
    >
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[12px] top-[9px]">
        💰
      </p>
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold left-[30px] top-[9px]">
        Find funding
      </p>
    </div>
  )
}

function PillSupportAthletes() {
  return (
    <div
      className="absolute drop-shadow-[0px_3px_4px_rgba(109,40,217,0.25)] h-[34px] left-[129px] rounded-[50px] text-[13px] text-white top-[24px] w-[148px]"
      style={{
        backgroundImage:
          "linear-gradient(-12.9381deg, rgb(109, 40, 217) 14.645%, rgb(88, 46, 191) 85.355%)",
      }}
      data-name="pill-Support athletes"
    >
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[12px] top-[9px]">
        🤝
      </p>
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold left-[30px] top-[9px]">
        Support athletes
      </p>
    </div>
  )
}

function PillBuildPartnerships() {
  return (
    <div
      className="absolute bg-white border-[#e2e8f0] border-[1.5px] border-solid font-['Inter:Regular',sans-serif] font-normal h-[34px] left-[285px] rounded-[50px] text-[13px] top-[24px] w-[154px]"
      data-name="pill-Build partnerships"
    >
      <p className="absolute left-[10.5px] text-[#64748b] top-[7.5px]">🔗</p>
      <p className="absolute left-[28.5px] text-[#334155] top-[7.5px]">
        Build partnerships
      </p>
    </div>
  )
}

function PillConductResearch() {
  return (
    <div
      className="absolute bg-white border-[#e2e8f0] border-[1.5px] border-solid font-['Inter:Regular',sans-serif] font-normal h-[34px] left-0 rounded-[50px] text-[13px] top-[66px] w-[152px]"
      data-name="pill-Conduct research"
    >
      <p className="absolute left-[10.5px] text-[#64748b] top-[7.5px]">📊</p>
      <p className="absolute left-[28.5px] text-[#334155] top-[7.5px]">
        Conduct research
      </p>
    </div>
  )
}

function PillVolunteer() {
  return (
    <div
      className="absolute bg-white border-[#e2e8f0] border-[1.5px] border-solid font-['Inter:Regular',sans-serif] font-normal h-[34px] left-[160px] rounded-[50px] text-[13px] top-[66px] w-[101px]"
      data-name="pill-Volunteer"
    >
      <p className="absolute left-[10.5px] text-[#64748b] top-[7.5px]">✋</p>
      <p className="absolute left-[28.5px] text-[#334155] top-[7.5px]">
        Volunteer
      </p>
    </div>
  )
}

function PillMentor() {
  return (
    <div
      className="absolute bg-white border-[#e2e8f0] border-[1.5px] border-solid font-['Inter:Regular',sans-serif] font-normal h-[34px] left-[269px] rounded-[50px] text-[13px] top-[66px] w-[86px]"
      data-name="pill-Mentor"
    >
      <p className="absolute left-[10.5px] text-[#64748b] top-[7.5px]">👥</p>
      <p className="absolute left-[28.5px] text-[#334155] top-[7.5px]">
        Mentor
      </p>
    </div>
  )
}

function PillShowcaseImpact() {
  return (
    <div
      className="absolute bg-white border-[#e2e8f0] border-[1.5px] border-solid font-['Inter:Regular',sans-serif] font-normal h-[34px] left-[363px] rounded-[50px] text-[13px] top-[66px] w-[151px]"
      data-name="pill-Showcase impact"
    >
      <p className="absolute left-[10.5px] text-[#64748b] top-[7.5px]">📈</p>
      <p className="absolute left-[28.5px] text-[#334155] top-[7.5px]">
        Showcase impact
      </p>
    </div>
  )
}

function PillLearnMore() {
  return (
    <div
      className="absolute bg-white border-[#e2e8f0] border-[1.5px] border-solid font-['Inter:Regular',sans-serif] font-normal h-[34px] left-0 rounded-[50px] text-[13px] top-[108px] w-[112px]"
      data-name="pill-Learn more"
    >
      <p className="absolute left-[10.5px] text-[#64748b] top-[7.5px]">ℹ️</p>
      <p className="absolute left-[28.5px] text-[#334155] top-[7.5px]">
        Learn more
      </p>
    </div>
  )
}

function PillOther() {
  return (
    <div
      className="absolute bg-white border-[#e2e8f0] border-[1.5px] border-solid font-['Inter:Regular',sans-serif] font-normal h-[34px] left-[120px] rounded-[50px] text-[13px] top-[108px] w-[75px]"
      data-name="pill-Other"
    >
      <p className="absolute left-[10.5px] text-[#64748b] top-[7.5px]">···</p>
      <p className="absolute left-[26.5px] text-[#334155] top-[7.5px]">Other</p>
    </div>
  )
}

function InvolvementSection() {
  return (
    <div
      className="[word-break:break-word] h-[144px] leading-[normal] not-italic relative shrink-0 w-[544px] whitespace-nowrap"
      data-name="involvement-section"
    >
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold left-0 text-[#0f172a] text-[12px] top-0">
        How would you like to get involved?
      </p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[211px] text-[#94a3b8] text-[12px] top-0">
        (Select all that apply)
      </p>
      <PillFindFunding />
      <PillSupportAthletes />
      <PillBuildPartnerships />
      <PillConductResearch />
      <PillVolunteer />
      <PillMentor />
      <PillShowcaseImpact />
      <PillLearnMore />
      <PillOther />
    </div>
  )
}

function Check1() {
  return (
    <div className="relative shrink-0 size-[10px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 10 10"
      >
        <g id="check">
          <path
            d={svgPaths.p11ffd8}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Check() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[10px]"
      data-name="check"
    >
      <Check1 />
    </div>
  )
}

function Checkbox() {
  return (
    <div
      className="bg-[#5046e5] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[16px]"
      data-name="checkbox"
    >
      <Check />
    </div>
  )
}

function Frame36() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-start relative shrink-0 w-full"
      data-name="Frame"
    >
      <Checkbox />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[1.4] min-w-px not-italic relative text-[#475569] text-[13px]">
        I agree to receive updates about the pilot and Pektus impact research.
      </p>
    </div>
  )
}

function SubmitButton() {
  return (
    <button
      className="bg-gradient-to-r content-stretch cursor-pointer flex from-[#492581] h-[48px] items-center justify-center relative rounded-[50px] shrink-0 to-[#2c277f] w-full"
      data-name="submit-button"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[15px] text-left text-white whitespace-nowrap">
        Join the Pilot →
      </p>
    </button>
  )
}

function Frame37() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full"
      data-name="Frame"
    >
      <SubmitButton />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#475569] text-[11px] text-center w-full">
        <span className="leading-[normal]">{`By joining, you agree to our `}</span>
        <a
          className="[text-decoration-skip-ink:none] [text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[normal] text-[#5046e5] underline"
          href="https://example.com/privacy"
          target="_blank"
        >
          <span
            className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid underline"
            href="https://example.com/privacy"
            target="_blank"
          >
            Privacy Policy
          </span>
        </a>
        <span className="leading-[normal]">{` and `}</span>
        <a
          className="[text-decoration-skip-ink:none] [text-underline-position:from-font] cursor-pointer decoration-from-font decoration-solid leading-[normal] text-[#5046e5] underline"
          href="https://example.com/terms"
          target="_blank"
        >
          <span
            className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid underline"
            href="https://example.com/terms"
            target="_blank"
          >
            Terms of Use
          </span>
        </a>
        <span className="leading-[normal]">.</span>
      </p>
    </div>
  )
}

function RightPanel() {
  return (
    <div
      className="bg-white h-full relative shrink-0 w-[640px]"
      data-name="right-panel"
    >
      <div className="content-stretch flex flex-col gap-[30px] items-start p-[48px] relative size-full">
        <Frame7 />
        <Frame9 />
        <Frame17 />
        <InvolvementSection />
        <Frame36 />
        <Frame37 />
      </div>
    </div>
  )
}

export default function JoinModalV() {
  return (
    <div
      className="content-stretch drop-shadow-[0px_16px_20px_rgba(0,0,0,0.25)] flex items-start overflow-clip relative rounded-[24px] size-full"
      data-name="Join Modal v2"
    >
      <LeftPanel />
      <RightPanel />
    </div>
  )
}
