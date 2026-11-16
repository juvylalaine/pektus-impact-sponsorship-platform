import svgPaths from "./svg-hf66suobhe"

function XCircle() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="x-circle">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath="url(#clip0_6262_2052)" id="x-circle">
          <path
            d={svgPaths.p30a06080}
            id="Vector"
            stroke="var(--stroke-0, #4B5563)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_2052">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function IconXClose() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[20px]"
      data-name="icon-x-close"
    >
      <XCircle />
    </div>
  )
}

function CloseButton() {
  return (
    <button
      className="absolute bg-[rgba(0,0,0,0)] content-stretch cursor-pointer flex items-center justify-center right-[24px] rounded-[18px] size-[36px] top-[24px]"
      data-name="close-button"
    >
      <IconXClose />
    </button>
  )
}

function Check() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 32 32"
      >
        <g id="check">
          <path
            d={svgPaths.p24ddc900}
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

function IconCheckmark() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[32px]"
      data-name="icon-checkmark"
    >
      <Check />
    </div>
  )
}

function SuccessCircle() {
  return (
    <div
      className="bg-[#4f46e5] content-stretch drop-shadow-[0px_8px_10px_rgba(79,70,229,0.25)] flex flex-col items-center justify-center relative rounded-[42px] shrink-0 size-[84px]"
      data-name="success-circle"
    >
      <IconCheckmark />
    </div>
  )
}

function CelebrationContainer() {
  return (
    <div
      className="content-stretch flex flex-col h-[140px] items-center justify-center relative shrink-0 w-full"
      data-name="celebration-container"
    >
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[18.043px] items-center justify-center left-[calc(50%-122.24px)] top-[calc(50%-38.98px)] w-[13.8px]">
        <div className="flex-none rotate-15">
          <div
            className="bg-[#8b5cf6] h-[16px] relative rounded-[1.5px] w-[10px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%-94px)] size-[11.314px] top-[calc(50%-78.34px)]">
        <div className="flex-none rotate-45">
          <div
            className="bg-[#f59e0b] relative rounded-[2px] size-[8px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[22.454px] items-center justify-center left-[calc(50%-56.05px)] top-[calc(50%-104.27px)] w-[19.892px]">
        <div className="-rotate-30 flex-none">
          <div
            className="bg-[#10b981] h-[19px] relative rounded-[1.5px] w-[12px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%-106.15px)] size-[12.294px] top-[calc(50%+11.65px)]">
        <div className="flex-none rotate-60">
          <div
            className="bg-[#06b6d4] relative rounded-[2px] size-[9px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[20.234px] items-center justify-center left-[calc(50%-67.86px)] top-[calc(50%+38.27px)] w-[15.284px]">
        <div className="-rotate-15 flex-none">
          <div
            className="bg-[#ec4899] h-[18px] relative rounded-[1.5px] w-[11px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%+111.27px)] size-[11.535px] top-[calc(50%-51.81px)]">
        <div className="-rotate-20 flex-none">
          <div
            className="bg-[#06b6d4] relative rounded-[2px] size-[9px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[21.054px] items-center justify-center left-[calc(50%+73.84px)] top-[calc(50%-88.47px)] w-[19.335px]">
        <div className="flex-none rotate-35">
          <div
            className="bg-[#ec4899] h-[18px] relative rounded-[1.5px] w-[11px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%+51.45px)] size-[9.9px] top-[calc(50%-113.5px)]">
        <div className="-rotate-45 flex-none">
          <div
            className="bg-[#f59e0b] relative rounded-[2px] size-[7px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex h-[17.729px] items-center justify-center left-[calc(50%+88.23px)] top-[calc(50%+20.86px)] w-[13.108px]">
        <div className="flex-none rotate-12">
          <div
            className="bg-[#8b5cf6] h-[16px] relative rounded-[1.5px] w-[10px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex items-center justify-center left-[calc(50%+55.51px)] size-[11.271px] top-[calc(50%+51.64px)]">
        <div className="flex-none rotate-50">
          <div
            className="bg-[#10b981] relative rounded-[2px] size-[8px]"
            data-name="confetti-piece"
          />
        </div>
      </div>
      <SuccessCircle />
    </div>
  )
}

function HeaderTextBlock() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-center not-italic relative shrink-0 text-center w-full"
      data-name="header-text-block"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.3] min-w-full relative shrink-0 text-[#1f2937] text-[24px] w-[min-content]">
        Welcome to the Pektus Pilot! 🎉
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#4b5563] text-[15px] w-[418px]">
        <span className="leading-[1.5]">{`You're officially one of the first people helping shape the future of `}</span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[1.5] text-[#4f46e5]">
          sustainable sports sponsorship
        </span>
        <span className="leading-[1.5]">.</span>
      </p>
    </div>
  )
}

function Mail() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mail">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="mail">
          <path
            d={svgPaths.p32e4b800}
            id="Vector"
            stroke="var(--stroke-0, #4F46E5)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function IconMail() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[20px]"
      data-name="icon-mail"
    >
      <Mail />
    </div>
  )
}

function EnvelopeIconContainer() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[36px]"
      data-name="envelope-icon-container"
    >
      <IconMail />
    </div>
  )
}

function CardTextContainer() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[1.4] not-italic relative shrink-0 w-[424px]"
      data-name="card-text-container"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#1f2937] text-[15px] w-full">{`We've received your application and will review it shortly.`}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#4b5563] text-[13px] w-full">
        Our team will reach out via email with next steps, timelines, and
        opportunities to get involved.
      </p>
    </div>
  )
}

function StatusCard() {
  return (
    <div
      className="bg-[#f5f3ff] content-stretch flex gap-[16px] items-center justify-center p-[20px] relative rounded-[16px] shrink-0 w-[503px]"
      data-name="status-card"
    >
      <div
        aria-hidden
        className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]"
      />
      <EnvelopeIconContainer />
      <CardTextContainer />
    </div>
  )
}

function SectionDivider() {
  return (
    <div
      className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full"
      data-name="section-divider"
    >
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 226 1"
          >
            <line
              id="Line"
              stroke="var(--stroke-0, #E5E7EB)"
              x2="226"
              y1="0.5"
              y2="0.5"
            />
          </svg>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#4f46e5] text-[12px] uppercase whitespace-nowrap">
        What Happens Next?
      </p>
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 226 1"
          >
            <line
              id="Line"
              stroke="var(--stroke-0, #E5E7EB)"
              x2="226"
              y1="0.5"
              y2="0.5"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

function Clipboard() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="clipboard">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="clipboard">
          <path
            d={svgPaths.p3ebb11b0}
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

function IconClipboard() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[20px]"
      data-name="icon-clipboard"
    >
      <Clipboard />
    </div>
  )
}

function CircleWrapper() {
  return (
    <div
      className="bg-[#4f46e5] content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 size-[40px]"
      data-name="circle-wrapper"
    >
      <IconClipboard />
    </div>
  )
}

function StepVisual() {
  return (
    <div
      className="content-stretch flex items-center justify-center relative shrink-0 w-full"
      data-name="step-visual"
    >
      <CircleWrapper />
    </div>
  )
}

function StepBadge() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[4px] shrink-0"
      data-name="step-badge"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#4f46e5] text-[10px] uppercase whitespace-nowrap">
        STEP 1
      </p>
    </div>
  )
}

function StepInfo() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full"
      data-name="step-info"
    >
      <StepBadge />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.3] min-w-full not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center w-[min-content]">
        Application received
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#4b5563] text-[12px] text-center w-[min-content]">{`We've safely received your details.`}</p>
    </div>
  )
}

function Step() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center min-w-px relative"
      data-name="step-1"
    >
      <StepVisual />
      <StepInfo />
    </div>
  )
}

function Users() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="users">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="users">
          <path
            d={svgPaths.p1165c980}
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

function IconUserMultipleGroup() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[20px]"
      data-name="icon-user-multiple-group"
    >
      <Users />
    </div>
  )
}

function CircleWrapper1() {
  return (
    <div
      className="bg-[#4f46e5] content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 size-[40px]"
      data-name="circle-wrapper"
    >
      <IconUserMultipleGroup />
    </div>
  )
}

function StepVisual1() {
  return (
    <div
      className="content-stretch flex items-center justify-center relative shrink-0 w-full"
      data-name="step-visual"
    >
      <CircleWrapper1 />
    </div>
  )
}

function StepBadge1() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[4px] shrink-0"
      data-name="step-badge"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#4f46e5] text-[10px] uppercase whitespace-nowrap">
        STEP 2
      </p>
    </div>
  )
}

function StepInfo1() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full"
      data-name="step-info"
    >
      <StepBadge1 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.3] min-w-full not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center w-[min-content]">
        Review
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#4b5563] text-[12px] text-center w-[min-content]">{`We'll review your submission to understand how you'd like to participate.`}</p>
    </div>
  )
}

function Step1() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center min-w-px relative"
      data-name="step-2"
    >
      <StepVisual1 />
      <StepInfo1 />
    </div>
  )
}

function MailOpen() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mail-open">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath="url(#clip0_6262_2061)" id="mail-open">
          <path
            d={svgPaths.p251a7ee0}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_2061">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function IconMailOpened() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[20px]"
      data-name="icon-mail-opened"
    >
      <MailOpen />
    </div>
  )
}

function CircleWrapper2() {
  return (
    <div
      className="bg-[#4f46e5] content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 size-[40px]"
      data-name="circle-wrapper"
    >
      <IconMailOpened />
    </div>
  )
}

function StepVisual2() {
  return (
    <div
      className="content-stretch flex items-center justify-center relative shrink-0 w-full"
      data-name="step-visual"
    >
      <CircleWrapper2 />
    </div>
  )
}

function StepBadge2() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-start px-[8px] py-[2px] relative rounded-[4px] shrink-0"
      data-name="step-badge"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#4f46e5] text-[10px] uppercase whitespace-nowrap">
        STEP 3
      </p>
    </div>
  )
}

function StepInfo2() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full"
      data-name="step-info"
    >
      <StepBadge2 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.3] min-w-full not-italic relative shrink-0 text-[#1f2937] text-[14px] text-center w-[min-content]">
        Welcome email
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#4b5563] text-[12px] text-center w-[min-content]">{`You'll receive an email with the next steps, updates, and ways to get involved.`}</p>
    </div>
  )
}

function Step2() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-center min-w-px relative"
      data-name="step-3"
    >
      <StepVisual2 />
      <StepInfo2 />
    </div>
  )
}

function TimelineStepsRow() {
  return (
    <div
      className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full"
      data-name="timeline-steps-row"
    >
      <Step />
      <Step1 />
      <Step2 />
    </div>
  )
}

function TimelineContainer() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="timeline-container"
    >
      <TimelineStepsRow />
    </div>
  )
}

function Heart() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="heart">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="heart">
          <path
            d={svgPaths.pda0ca00}
            id="Vector"
            stroke="var(--stroke-0, #4F46E5)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function IconHeart() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[20px]"
      data-name="icon-heart"
    >
      <Heart />
    </div>
  )
}

function HeartIconWrapper() {
  return (
    <div
      className="bg-[#ede9fe] content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 size-[40px]"
      data-name="heart-icon-wrapper"
    >
      <IconHeart />
    </div>
  )
}

function BannerMessage() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] gap-[12px] items-center justify-center min-w-px relative"
      data-name="banner-message"
    >
      <HeartIconWrapper />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0] min-w-px not-italic relative text-[#1f2937] text-[0px]">
        <span className="leading-[20px] text-[13px]">{`Thank you for believing that `}</span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[20px] text-[#4f46e5] text-[13px]">
          talent deserves opportunity.
        </span>
      </p>
    </div>
  )
}

function House() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="house">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="house">
          <path
            d={svgPaths.p10300980}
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

function IconHome() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[18px]"
      data-name="icon-home-01"
    >
      <House />
    </div>
  )
}

function BtnHome() {
  return (
    <div
      className="bg-[#4f46e5] content-stretch drop-shadow-[0px_2px_2px_rgba(79,70,229,0.13)] flex gap-[8px] items-center justify-center p-[12px] relative rounded-[10px] shrink-0"
      data-name="btn-home"
    >
      <IconHome />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap">
        Return to Home
      </p>
    </div>
  )
}

function Star() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="star">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="star">
          <path
            d={svgPaths.p2d98d000}
            id="Vector"
            stroke="var(--stroke-0, #4F46E5)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function IconStar() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[18px]"
      data-name="icon-star-01"
    >
      <Star />
    </div>
  )
}

function BtnFollow() {
  return (
    <div
      className="bg-white content-stretch flex gap-[8px] items-center justify-center p-[12px] relative rounded-[10px] shrink-0"
      data-name="btn-follow"
    >
      <div
        aria-hidden
        className="absolute border border-[#4f46e5] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <IconStar />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#4f46e5] text-[13px] whitespace-nowrap">
        Follow our journey
      </p>
    </div>
  )
}

function BannerActions() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center justify-center relative shrink-0"
      data-name="banner-actions"
    >
      <BtnHome />
      <BtnFollow />
    </div>
  )
}

function BottomBanner() {
  return (
    <div
      className="bg-[#f5f3ff] relative rounded-[16px] shrink-0 w-full"
      data-name="bottom-banner"
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-center p-[16px] relative size-full">
          <BannerMessage />
          <BannerActions />
        </div>
      </div>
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
        <g clipPath="url(#clip0_6262_2049)" id="lock-keyhole">
          <path
            d={svgPaths.p2d1e0d00}
            id="Vector"
            stroke="var(--stroke-0, #9CA3AF)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_2049">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function IconLock() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[14px]"
      data-name="icon-lock-01"
    >
      <LockKeyhole />
    </div>
  )
}

function SecurityNotice() {
  return (
    <div
      className="content-stretch flex gap-[6px] items-center justify-center relative shrink-0 w-full"
      data-name="security-notice"
    >
      <IconLock />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.4] not-italic relative shrink-0 text-[#9ca3af] text-[12px] whitespace-nowrap">
        Your information is secure and will only be used for Pektus pilot
        communications.
      </p>
    </div>
  )
}

export default function SuccessModal() {
  return (
    <div
      className="bg-white relative rounded-[28px] size-full"
      data-name="success-modal"
    >
      <div className="content-stretch flex flex-col gap-[32px] items-center justify-center overflow-clip pb-[40px] pt-[56px] px-[48px] relative rounded-[inherit] size-full">
        <CloseButton />
        <CelebrationContainer />
        <HeaderTextBlock />
        <StatusCard />
        <SectionDivider />
        <TimelineContainer />
        <BottomBanner />
        <SecurityNotice />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[28px] shadow-[0px_24px_48px_-4px_rgba(15,15,26,0.07)]"
      />
    </div>
  )
}
