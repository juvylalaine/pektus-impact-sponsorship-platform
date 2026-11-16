import svgPaths from "./svg-mipjbtjpq7"
import imgHeroSection from "./690fe36002f7f437861c045d763dbc310d36e2ae.png"
import imgImageFemaleAthleteInAction from "./5869fffc1c4b3cd47ff02a2625090a633e5bca33.png"
import imgImageAthletes from "./0775d11da46845b2f13909183fba6154210e7d2a.png"
import imgImageClubsTeams from "./78e4f31bb57bb814c7abb3334e5a1fa767279280.png"
import imgImageSponsorBusiness from "./b669861c7407f9e0376f5de6ade95cac4f36e9fb.png"
import imgImageOrganisationFoundation from "./cf0b99a94beaff1746939acbc8c91a3f4c046f76.png"
import imgImageSportsProfessionals from "./9c000acdceac1e0158f2941fa7bccc0c37291043.png"
import imgImageCommunitySupporters from "./37e93f75e554587003495954eeb4ae33955bd720.png"
import imgForm from "./f5345745dfb12ff01adb8458b4c0f6858ad46541.png"
import imgSharedCta from "./8bf4ff04d6bd6332d3673d560962f72435e88d7c.png"
import imgImagePektus from "./bdd44c8a8f8812e19c5ddb6bcb1f819a63d6ec3c.png"

function Leeds100Badge() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="leeds-100-badge"
    >
      <div
        className="bg-[#f5c518] h-[2px] relative rounded-[1px] shrink-0 w-[40px]"
        data-name="accent-line"
      />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-w-px not-italic relative text-[#f5c518] text-[12px] uppercase">
        THE LEEDS 100
      </p>
    </div>
  )
}

function TitleGroup() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
      data-name="title-group"
    >
      <Leeds100Badge />
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[56px] text-white w-[739px]">
        <span className="leading-[1.1]">{`Leeds is helping build the future of `}</span>
        <span className="leading-[1.1] text-[#f5c518]">fair</span>
        <span className="leading-[1.1] text-[#a78bfa]">{` `}</span>
        <span className="leading-[1.1]">sponsorship.</span>
      </p>
    </div>
  )
}

function Microscope() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="microscope">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 28 28"
      >
        <g id="microscope">
          <path
            d={svgPaths.p2ad2b900}
            id="Vector"
            stroke="var(--stroke-0, #7C3AED)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Frame() {
  return (
    <div
      className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]"
      data-name="Frame"
    >
      <Microscope />
    </div>
  )
}

function Prop() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative"
      data-name="prop"
    >
      <Frame />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-w-full not-italic relative shrink-0 text-[#f9fafb] text-[14px] w-[min-content]">
        Research-led
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#cbd5e1] text-[12px] w-[min-content]">
        Built on published research and the Pektus Framework™
      </p>
    </div>
  )
}

function Users() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="users">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 28 28"
      >
        <g id="users">
          <path
            d={svgPaths.p2488cd80}
            id="Vector"
            stroke="var(--stroke-0, #7C3AED)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Frame1() {
  return (
    <div
      className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]"
      data-name="Frame"
    >
      <Users />
    </div>
  )
}

function Prop1() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative"
      data-name="prop"
    >
      <Frame1 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-w-full not-italic relative shrink-0 text-[#f9fafb] text-[14px] w-[min-content]">
        Community-powered
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#cbd5e1] text-[12px] w-[min-content]">
        Designed with real people, for real impact
      </p>
    </div>
  )
}

function MapPin() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="map-pin">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 28 28"
      >
        <g id="map-pin">
          <path
            d={svgPaths.p17dd6300}
            id="Vector"
            stroke="var(--stroke-0, #7C3AED)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Frame2() {
  return (
    <div
      className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]"
      data-name="Frame"
    >
      <MapPin />
    </div>
  )
}

function Prop2() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative"
      data-name="prop"
    >
      <Frame2 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-w-full not-italic relative shrink-0 text-[#f9fafb] text-[14px] w-[min-content]">
        Built in Leeds
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#cbd5e1] text-[12px] w-[min-content]">
        Testing locally, learning globally
      </p>
    </div>
  )
}

function Zap() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="zap">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 28 28"
      >
        <g id="zap">
          <path
            d={svgPaths.p17df7700}
            id="Vector"
            stroke="var(--stroke-0, #7C3AED)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Frame3() {
  return (
    <div
      className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[32px]"
      data-name="Frame"
    >
      <Zap />
    </div>
  )
}

function Prop3() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative"
      data-name="prop"
    >
      <Frame3 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] min-w-full not-italic relative shrink-0 text-[#f9fafb] text-[14px] w-[min-content]">
        Designed to scale
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[#cbd5e1] text-[12px] w-[min-content]">
        A model for fair sponsorship, anywhere
      </p>
    </div>
  )
}

function ValueProps() {
  return (
    <div
      className="content-stretch flex gap-[24px] items-start pt-[24px] relative shrink-0 w-full"
      data-name="value-props"
    >
      <Prop />
      <Prop1 />
      <Prop2 />
      <Prop3 />
    </div>
  )
}

function HeroText() {
  return (
    <div className="relative shrink-0 w-[720px]" data-name="hero-text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[32px] items-start relative size-full">
        <TitleGroup />
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.6] not-italic relative shrink-0 text-[#e5e7eb] text-[16px] w-[580px]">{`We're inviting athletes, clubs, businesses, universities and community organisations across Leeds to become Founding Contributors to the first Pektus Pilot.`}</p>
        <ValueProps />
      </div>
    </div>
  )
}

function Container() {
  return (
    <div
      className="absolute content-stretch flex flex-col items-start left-[80px] max-w-[1280px] pb-[64px] pl-[50px] pr-[32px] pt-[96px] top-[220px] w-[1280px]"
      data-name="Container"
    >
      <HeroText />
    </div>
  )
}

function Frame4() {
  return (
    <div
      className="content-stretch flex font-['Inter:Extra_Bold',sans-serif] font-extrabold gap-[4px] items-baseline relative shrink-0"
      data-name="Frame"
    >
      <p className="relative shrink-0 text-[72px] text-white">18</p>
      <p className="relative shrink-0 text-[#f5c518] text-[40px]">/ 100</p>
    </div>
  )
}

function CardHeader() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[normal] not-italic relative shrink-0 w-full whitespace-nowrap"
      data-name="card-header"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[#f5c518] text-[12px] uppercase">
        THE LEEDS 100
      </p>
      <Frame4 />
      <p className="font-['Inter:Medium',sans-serif] font-medium relative shrink-0 text-[#94a3b8] text-[14px]">
        Founding Contributors
      </p>
    </div>
  )
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d={svgPaths.p32a2b00}
            id="Vector"
            stroke="var(--stroke-0, #F5C518)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Button() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center relative shrink-0"
      data-name="Button"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[19.5px] not-italic relative shrink-0 text-[#f5c518] text-[13px] text-center tracking-[-0.0762px] whitespace-nowrap">
        Be a founding contributor
      </p>
      <Icon />
    </div>
  )
}

function Frame5() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0"
      data-name="Frame"
    >
      <Button />
    </div>
  )
}

function StatsCard() {
  return (
    <div
      className="absolute bg-[#10101a] content-stretch drop-shadow-[0px_20px_20px_black] flex flex-col gap-[32px] items-start left-[1062px] p-[32px] rounded-[24px] top-[499px] w-[298px]"
      data-name="stats-card"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[24px]"
      />
      <CardHeader />
      <div className="h-0 relative shrink-0 w-full" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 234 1"
          >
            <line
              id="Line"
              stroke="var(--stroke-0, white)"
              strokeOpacity="0.101961"
              x2="234"
              y1="0.5"
              y2="0.5"
            />
          </svg>
        </div>
      </div>
      <Frame5 />
    </div>
  )
}

function HeroSection() {
  return (
    <div
      className="h-[857px] min-h-[595.7999877929688px] relative shrink-0 w-full"
      data-name="HeroSection"
    >
      <div
        aria-hidden
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none"
      >
        <img
          alt=""
          className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-cover size-full"
          src={imgHeroSection}
        />
        <div
          className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(56, 56, 56, 0.8) 0%, rgba(49, 49, 50, 0.773) 7.1429%, rgba(43, 43, 44, 0.74) 14.286%, rgba(36, 36, 38, 0.714) 21.429%, rgba(30, 30, 32, 0.686) 28.571%, rgba(24, 24, 26, 0.66) 35.714%, rgba(18, 18, 20, 0.627) 42.857%, rgba(12, 12, 15, 0.6) 50%, rgba(16, 16, 18, 0.643) 57.143%, rgba(19, 19, 22, 0.686) 64.286%, rgba(23, 23, 25, 0.73) 71.429%, rgba(27, 27, 28, 0.773) 78.571%, rgba(31, 31, 32, 0.816) 85.714%, rgba(35, 35, 35, 0.86) 92.857%, rgba(39, 39, 39, 0.9) 100%)",
          }}
        />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container />
        <StatsCard />
      </div>
    </div>
  )
}

function Paragraph() {
  return (
    <div className="relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[18px] not-italic relative shrink-0 text-[#432dd7] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">
          Pektus pilot
        </p>
      </div>
    </div>
  )
}

function Container4() {
  return (
    <div
      className="absolute bg-[#e0e7ff] content-stretch flex items-center left-0 px-[15px] py-[3px] rounded-[16777200px] top-[1.5px]"
      data-name="Container"
    >
      <Paragraph />
    </div>
  )
}

function Container3() {
  return (
    <div className="h-[41.5px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container4 />
      </div>
    </div>
  )
}

function Heading() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[60px] not-italic relative shrink-0 text-[#101828] text-[48px] tracking-[0.7016px] w-full">
          Why Leeds?
        </p>
      </div>
    </div>
  )
}

function Paragraph1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[29.25px] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.8795px] w-full">{`Leeds has one of the UK's strongest sporting ecosystems, from world-class universities and professional clubs to thriving grassroots communities.`}</p>
      </div>
    </div>
  )
}

function Paragraph2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.6] not-italic relative shrink-0 text-[#0a0a14] text-[16px] w-full">{`Rather than building Pektus in isolation, we're building it alongside the people who will use it first.`}</p>
      </div>
    </div>
  )
}

function Button1() {
  return (
    <div
      className="absolute h-[24px] left-0 top-0 w-[346.438px]"
      data-name="Button"
    >
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Bold',sans-serif] font-bold leading-[24px] left-[54.5px] not-italic text-[#4f39f6] text-[16px] text-center top-[-0.5px] tracking-[-0.6225px] whitespace-nowrap">
        Get involved →
      </p>
    </div>
  )
}

function Container5() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button1 />
      </div>
    </div>
  )
}

function Container2() {
  return (
    <div className="relative shrink-0 w-[449px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[30px] items-start relative size-full">
        <Container3 />
        <Heading />
        <Paragraph1 />
        <Paragraph2 />
        <Container5 />
      </div>
    </div>
  )
}

function ImageFemaleAthleteInAction() {
  return (
    <div
      className="h-[432px] relative shrink-0 w-full"
      data-name="Image (Female athlete in action)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageFemaleAthleteInAction}
      />
    </div>
  )
}

function Container7() {
  return (
    <div
      className="bg-[rgba(255,255,255,0)] h-[424px] relative rounded-bl-[30px] rounded-tr-[30px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-[544px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <ImageFemaleAthleteInAction />
      </div>
    </div>
  )
}

function MonthPill() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex items-start px-[10px] py-[6px] relative rounded-[999px] shrink-0"
      data-name="month-pill"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(253,215,125,0.35)] border-solid inset-0 pointer-events-none rounded-[999px]"
      />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#fdce62] text-[13px] whitespace-nowrap">
        July
      </p>
    </div>
  )
}

function Frame7() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <MonthPill />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#e0d3c0] text-[13px]">
        Pilot opens
      </p>
    </div>
  )
}

function MonthPill1() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex items-start px-[10px] py-[6px] relative rounded-[999px] shrink-0"
      data-name="month-pill"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(253,215,125,0.35)] border-solid inset-0 pointer-events-none rounded-[999px]"
      />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#fdce62] text-[13px] whitespace-nowrap">
        August
      </p>
    </div>
  )
}

function Frame8() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <MonthPill1 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#e0d3c0] text-[13px]">{`Surveys & interviews`}</p>
    </div>
  )
}

function MonthPill2() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex items-start px-[10px] py-[6px] relative rounded-[999px] shrink-0"
      data-name="month-pill"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(253,215,125,0.35)] border-solid inset-0 pointer-events-none rounded-[999px]"
      />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#fdce62] text-[13px] whitespace-nowrap">
        September
      </p>
    </div>
  )
}

function Frame9() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <MonthPill2 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#e0d3c0] text-[13px]">{`Club visits & prototype development`}</p>
    </div>
  )
}

function MonthPill3() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex items-start px-[10px] py-[6px] relative rounded-[999px] shrink-0"
      data-name="month-pill"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(253,215,125,0.35)] border-solid inset-0 pointer-events-none rounded-[999px]"
      />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#fdce62] text-[13px] whitespace-nowrap">
        October
      </p>
    </div>
  )
}

function Frame10() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <MonthPill3 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#e0d3c0] text-[13px]">
        Prototype testing
      </p>
    </div>
  )
}

function MonthPill4() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex items-start px-[10px] py-[6px] relative rounded-[999px] shrink-0"
      data-name="month-pill"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(253,215,125,0.35)] border-solid inset-0 pointer-events-none rounded-[999px]"
      />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#fdce62] text-[13px] whitespace-nowrap">
        November
      </p>
    </div>
  )
}

function Frame11() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <MonthPill4 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#e0d3c0] text-[13px]">
        Research insights
      </p>
    </div>
  )
}

function MonthPill5() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] content-stretch flex items-start px-[10px] py-[6px] relative rounded-[999px] shrink-0"
      data-name="month-pill"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(253,215,125,0.35)] border-solid inset-0 pointer-events-none rounded-[999px]"
      />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#fdce62] text-[13px] whitespace-nowrap">
        2027
      </p>
    </div>
  )
}

function Frame12() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <MonthPill5 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[#e0d3c0] text-[13px]">
        Platform launch
      </p>
    </div>
  )
}

function Frame6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Frame">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
        <Frame7 />
        <Frame8 />
        <Frame9 />
        <Frame10 />
        <Frame11 />
        <Frame12 />
      </div>
    </div>
  )
}

function Container8() {
  return (
    <div
      className="absolute drop-shadow-[0px_20px_6.25px_rgba(0,0,0,0.1)] left-[284.5px] rounded-br-[30px] rounded-tl-[30px] top-[143.5px] w-[292px]"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 292 325' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(16.222 0 0 29.545 0 -354.55)'><stop stop-color='rgba(217,119,6,0.5)' offset='0'/><stop stop-color='rgba(217,119,6,0)' offset='1'/></radialGradient></defs></svg>\"), linear-gradient(rgb(6, 4, 22) 0%, rgb(14, 8, 48) 100%)",
      }}
      data-name="Container"
    >
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-br-[30px] rounded-tl-[30px]"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[20px] items-start px-[21px] py-[17px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#fff9ef] text-[16px] whitespace-nowrap">{`What's happening in Leeds`}</p>
        <Frame6 />
      </div>
    </div>
  )
}

function Container6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[32px] relative size-full">
        <Container7 />
        <Container8 />
      </div>
    </div>
  )
}

function Leeds() {
  return (
    <div className="h-[486px] relative shrink-0 w-[597px]" data-name="Leeds">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container6 />
      </div>
    </div>
  )
}

function Container1() {
  return (
    <div
      className="content-stretch flex gap-[64px] items-start max-w-[1280px] px-[32px] relative shrink-0"
      data-name="Container"
    >
      <Container2 />
      <Leeds />
    </div>
  )
}

function ContainerMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container1 />
      </div>
    </div>
  )
}

function IspSection() {
  return (
    <div
      className="bg-white relative shrink-0 w-[1440px]"
      data-name="IspSection"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[96px] relative size-full">
        <ContainerMargin />
      </div>
    </div>
  )
}

function ImageAthletes() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Image (Athletes)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageAthletes}
      />
    </div>
  )
}

function Container12() {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(0deg, rgba(79, 57, 246, 0.65) 0%, rgba(71, 51, 223, 0.604) 7.1429%, rgba(63, 45, 200, 0.557) 14.286%, rgba(55, 39, 178, 0.51) 21.429%, rgba(47, 33, 157, 0.463) 28.571%, rgba(40, 27, 136, 0.42) 35.714%, rgba(32, 21, 115, 0.373) 42.857%, rgba(25, 16, 95, 0.325) 50%, rgba(18, 11, 76, 0.28) 57.143%, rgba(12, 6, 58, 0.23) 64.286%, rgba(6, 3, 40, 0.184) 71.429%, rgba(3, 1, 24, 0.137) 78.571%, rgba(1, 0, 9, 0.094) 85.714%, rgba(0, 0, 1, 0.047) 92.857%, rgba(0, 0, 0, 0) 100%)",
      }}
      data-name="Container"
    />
  )
}

function Container11() {
  return (
    <div
      className="content-stretch flex flex-col h-[120px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Container"
    >
      <ImageAthletes />
      <Container12 />
    </div>
  )
}

function Paragraph3() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[#4f39f6] text-[18px] tracking-[-0.6px] w-full">
        Athletes
      </p>
    </div>
  )
}

function Paragraph4() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#475467] text-[13px] tracking-[-0.1px] w-full">
        Turn your potential into opportunity.
      </p>
    </div>
  )
}

function ParagraphMargin() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Paragraph:margin"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#6a7282] text-[12px] tracking-[-0.2px] w-full">
        Create your athlete profile and connect with organisations that invest
        in talent, purpose and community impact.
      </p>
    </div>
  )
}

function Container13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[10px] items-start p-[16px] relative size-full">
        <Paragraph3 />
        <Paragraph4 />
        <ParagraphMargin />
      </div>
    </div>
  )
}

function Container10() {
  return (
    <div
      className="bg-white relative rounded-[24px] self-stretch shrink-0 w-[200px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container11 />
        <Container13 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.08)]"
      />
    </div>
  )
}

function ImageClubsTeams() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Image (Clubs / Teams)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageClubsTeams}
      />
    </div>
  )
}

function Container16() {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(0deg, rgba(224, 90, 58, 0.65) 0%, rgba(203, 81, 52, 0.604) 7.1429%, rgba(182, 72, 45, 0.557) 14.286%, rgba(162, 63, 39, 0.51) 21.429%, rgba(142, 54, 33, 0.463) 28.571%, rgba(123, 46, 27, 0.42) 35.714%, rgba(104, 38, 22, 0.373) 42.857%, rgba(86, 30, 16, 0.325) 50%, rgba(69, 22, 11, 0.28) 57.143%, rgba(52, 15, 6, 0.23) 64.286%, rgba(36, 8, 3, 0.184) 71.429%, rgba(21, 3, 1, 0.137) 78.571%, rgba(7, 1, 0, 0.094) 85.714%, rgba(1, 0, 0, 0.047) 92.857%, rgba(0, 0, 0, 0) 100%)",
      }}
      data-name="Container"
    />
  )
}

function Container15() {
  return (
    <div
      className="content-stretch flex flex-col h-[120px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Container"
    >
      <ImageClubsTeams />
      <Container16 />
    </div>
  )
}

function Paragraph5() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[#e05a3a] text-[18px] tracking-[-0.6px] w-full">
        Clubs / Teams
      </p>
    </div>
  )
}

function Paragraph6() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#475467] text-[13px] tracking-[-0.1px] w-full">
        Help more athletes stay in sport.
      </p>
    </div>
  )
}

function ParagraphMargin1() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Paragraph:margin"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#6a7282] text-[12px] tracking-[-0.2px] w-full">
        Partner with Pektus to unlock funding opportunities, showcase your
        impact and support the next generation of athletes.
      </p>
    </div>
  )
}

function Container17() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[10px] items-start p-[16px] relative size-full">
        <Paragraph5 />
        <Paragraph6 />
        <ParagraphMargin1 />
      </div>
    </div>
  )
}

function Container14() {
  return (
    <div
      className="bg-white relative rounded-[24px] self-stretch shrink-0 w-[200px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container15 />
        <Container17 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.08)]"
      />
    </div>
  )
}

function ImageSponsorBusiness() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Image (Sponsor / Business)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageSponsorBusiness}
      />
    </div>
  )
}

function Container20() {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(0deg, rgba(200, 149, 10, 0.65) 0%, rgba(181, 135, 8, 0.604) 7.1429%, rgba(162, 120, 6, 0.557) 14.286%, rgba(144, 107, 5, 0.51) 21.429%, rgba(127, 93, 4, 0.463) 28.571%, rgba(109, 80, 3, 0.42) 35.714%, rgba(92, 67, 2, 0.373) 42.857%, rgba(76, 55, 1, 0.325) 50%, rgba(60, 43, 1, 0.28) 57.143%, rgba(45, 31, 0, 0.23) 64.286%, rgba(31, 20, 0, 0.184) 71.429%, rgba(17, 10, 0, 0.137) 78.571%, rgba(6, 3, 0, 0.094) 85.714%, rgba(1, 0, 0, 0.047) 92.857%, rgba(0, 0, 0, 0) 100%)",
      }}
      data-name="Container"
    />
  )
}

function Container19() {
  return (
    <div
      className="content-stretch flex flex-col h-[120px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Container"
    >
      <ImageSponsorBusiness />
      <Container20 />
    </div>
  )
}

function Paragraph7() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[#c8950a] text-[18px] tracking-[-0.6px] w-full">
        Sponsor / Business
      </p>
    </div>
  )
}

function Paragraph8() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#475467] text-[13px] tracking-[-0.1px] w-full">
        Support talent. Measure real impact.
      </p>
    </div>
  )
}

function ParagraphMargin2() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Paragraph:margin"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#6a7282] text-[12px] tracking-[-0.2px] w-full">
        Fund verified athlete needs while receiving transparent reporting
        aligned with your CSR, ESG and community goals.
      </p>
    </div>
  )
}

function Container21() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[10px] items-start p-[16px] relative size-full">
        <Paragraph7 />
        <Paragraph8 />
        <ParagraphMargin2 />
      </div>
    </div>
  )
}

function Container18() {
  return (
    <div
      className="bg-white relative rounded-[24px] self-stretch shrink-0 w-[200px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container19 />
        <Container21 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.08)]"
      />
    </div>
  )
}

function ImageOrganisationFoundation() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Image (Organisation / Foundation)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageOrganisationFoundation}
      />
    </div>
  )
}

function Container24() {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(0deg, rgba(93, 170, 74, 0.65) 0%, rgba(84, 154, 66, 0.604) 7.1429%, rgba(74, 138, 59, 0.557) 14.286%, rgba(65, 122, 51, 0.51) 21.429%, rgba(56, 107, 44, 0.463) 28.571%, rgba(48, 92, 37, 0.42) 35.714%, rgba(39, 77, 30, 0.373) 42.857%, rgba(31, 63, 23, 0.325) 50%, rgba(23, 50, 16, 0.28) 57.143%, rgba(16, 37, 10, 0.23) 64.286%, rgba(8, 24, 5, 0.184) 71.429%, rgba(4, 13, 2, 0.137) 78.571%, rgba(1, 4, 1, 0.094) 85.714%, rgba(0, 0, 0, 0.047) 92.857%, rgba(0, 0, 0, 0) 100%)",
      }}
      data-name="Container"
    />
  )
}

function Container23() {
  return (
    <div
      className="content-stretch flex flex-col h-[120px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Container"
    >
      <ImageOrganisationFoundation />
      <Container24 />
    </div>
  )
}

function Paragraph9() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[#5daa4a] text-[18px] tracking-[-0.6px] w-full">
        Organisation / Foundation
      </p>
    </div>
  )
}

function Paragraph10() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#475467] text-[13px] tracking-[-0.1px] w-full">
        Multiply the impact of your programmes.
      </p>
    </div>
  )
}

function ParagraphMargin3() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Paragraph:margin"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#6a7282] text-[12px] tracking-[-0.2px] w-full">
        Collaborate on research, funding and community initiatives that create
        measurable opportunities through sport.
      </p>
    </div>
  )
}

function Container25() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[10px] items-start p-[16px] relative size-full">
        <Paragraph9 />
        <Paragraph10 />
        <ParagraphMargin3 />
      </div>
    </div>
  )
}

function Container22() {
  return (
    <div
      className="bg-white relative rounded-[24px] self-stretch shrink-0 w-[200px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container23 />
        <Container25 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.08)]"
      />
    </div>
  )
}

function ImageSportsProfessionals() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Image (Sports Professionals)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageSportsProfessionals}
      />
    </div>
  )
}

function Container28() {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(0deg, rgba(37, 99, 235, 0.65) 0%, rgba(32, 89, 213, 0.604) 7.1429%, rgba(28, 79, 191, 0.557) 14.286%, rgba(24, 70, 170, 0.51) 21.429%, rgba(19, 60, 149, 0.463) 28.571%, rgba(15, 51, 129, 0.42) 35.714%, rgba(11, 42, 110, 0.373) 42.857%, rgba(8, 33, 91, 0.325) 50%, rgba(5, 25, 72, 0.28) 57.143%, rgba(3, 17, 55, 0.23) 64.286%, rgba(1, 10, 38, 0.184) 71.429%, rgba(1, 4, 22, 0.137) 78.571%, rgba(0, 1, 8, 0.094) 85.714%, rgba(0, 0, 1, 0.047) 92.857%, rgba(0, 0, 0, 0) 100%)",
      }}
      data-name="Container"
    />
  )
}

function Container27() {
  return (
    <div
      className="content-stretch flex flex-col h-[120px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Container"
    >
      <ImageSportsProfessionals />
      <Container28 />
    </div>
  )
}

function Paragraph11() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[#2563eb] text-[18px] tracking-[-0.6px] w-full">
        Sports Professionals
      </p>
    </div>
  )
}

function Paragraph12() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#475467] text-[13px] tracking-[-0.1px] w-full">
        Help shape the next generation.
      </p>
    </div>
  )
}

function ParagraphMargin4() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Paragraph:margin"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#6a7282] text-[12px] tracking-[-0.2px] w-full">
        Refer athletes, share your expertise and strengthen the sporting
        ecosystem through trusted collaboration.
      </p>
    </div>
  )
}

function Container29() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[10px] items-start p-[16px] relative size-full">
        <Paragraph11 />
        <Paragraph12 />
        <ParagraphMargin4 />
      </div>
    </div>
  )
}

function Container26() {
  return (
    <div
      className="bg-white relative rounded-[24px] self-stretch shrink-0 w-[200px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container27 />
        <Container29 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.08)]"
      />
    </div>
  )
}

function ImageCommunitySupporters() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Image (Community & Supporters)"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageCommunitySupporters}
      />
    </div>
  )
}

function Container32() {
  return (
    <div
      className="absolute inset-0"
      style={{
        backgroundImage:
          "linear-gradient(0deg, rgba(42, 172, 170, 0.65) 0%, rgba(37, 156, 154, 0.604) 7.1429%, rgba(32, 139, 138, 0.557) 14.286%, rgba(27, 124, 122, 0.51) 21.429%, rgba(23, 108, 107, 0.463) 28.571%, rgba(18, 93, 92, 0.42) 35.714%, rgba(14, 78, 77, 0.373) 42.857%, rgba(10, 64, 63, 0.325) 50%, rgba(6, 50, 50, 0.28) 57.143%, rgba(3, 37, 37, 0.23) 64.286%, rgba(2, 25, 24, 0.184) 71.429%, rgba(1, 13, 13, 0.137) 78.571%, rgba(0, 4, 4, 0.094) 85.714%, rgba(0, 0, 0, 0.047) 92.857%, rgba(0, 0, 0, 0) 100%)",
      }}
      data-name="Container"
    />
  )
}

function Container31() {
  return (
    <div
      className="content-stretch flex flex-col h-[120px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Container"
    >
      <ImageCommunitySupporters />
      <Container32 />
    </div>
  )
}

function Paragraph13() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[4px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[22px] not-italic relative shrink-0 text-[#2aacaa] text-[18px] tracking-[-0.6px] w-full">{`Community & Supporters`}</p>
    </div>
  )
}

function Paragraph14() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[8px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] not-italic relative shrink-0 text-[#475467] text-[13px] tracking-[-0.1px] w-full">
        Every act of support changes a journey.
      </p>
    </div>
  )
}

function ParagraphMargin5() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Paragraph:margin"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[18px] not-italic relative shrink-0 text-[#6a7282] text-[12px] tracking-[-0.2px] w-full">{`Volunteer, mentor or champion talented athletes and help unlock opportunities where they're needed most.`}</p>
    </div>
  )
}

function Container33() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col gap-[10px] items-start p-[16px] relative size-full">
        <Paragraph13 />
        <Paragraph14 />
        <ParagraphMargin5 />
      </div>
    </div>
  )
}

function Container30() {
  return (
    <div
      className="bg-white relative rounded-[24px] self-stretch shrink-0 w-[200px]"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Container31 />
        <Container33 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_8px_24px_0px_rgba(0,0,0,0.08)]"
      />
    </div>
  )
}

function Container9() {
  return (
    <div
      className="content-stretch flex gap-[16px] h-[354px] items-start relative shrink-0 w-full"
      data-name="Container"
    >
      <Container10 />
      <Container14 />
      <Container18 />
      <Container22 />
      <Container26 />
      <Container30 />
    </div>
  )
}

function ContainerMargin1() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container9 />
    </div>
  )
}

function ContributorSection() {
  return (
    <div
      className="bg-[#f8fafc] relative shrink-0 w-full"
      data-name="contributor-section"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[34px] items-start p-[80px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.2] not-italic relative shrink-0 text-[#0a0a14] text-[40px] text-center w-full">
          Who can become a Founding Contributor?
        </p>
        <ContainerMargin1 />
      </div>
    </div>
  )
}

function Frame14() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-center not-italic relative shrink-0 w-full"
      data-name="Frame"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[0] relative shrink-0 text-[56px] text-white w-full">
        <span className="leading-[1.1]">{`This isn't just a pilot. `}</span>
        <span className="leading-[1.1] text-[#a78bfa]">{`It's a movement.`}</span>
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.6] relative shrink-0 text-[#94a3b8] text-[20px] w-full">
        Become one of the first 100 people helping shape the future of athlete
        sponsorship in Leeds.
      </p>
    </div>
  )
}

function Button2() {
  return (
    <div
      className="bg-[#7c3aed] relative rounded-[100px] shrink-0 w-full"
      data-name="button"
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[20px] py-[12px] relative size-full">
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
            Join the Leeds 100
          </p>
        </div>
      </div>
    </div>
  )
}

function Frame13() {
  return (
    <div
      className="content-stretch flex flex-col gap-[40px] items-center justify-center relative shrink-0 w-[600px]"
      data-name="Frame"
    >
      <Frame14 />
      <Button2 />
    </div>
  )
}

function Check() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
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

function Frame18() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <Check />
    </div>
  )
}

function Frame17() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <Frame18 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-w-px not-italic relative text-[#1e293b] text-[15px]">
        Shape future platform features
      </p>
    </div>
  )
}

function Check1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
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

function Frame20() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <Check1 />
    </div>
  )
}

function Frame19() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <Frame20 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-w-px not-italic relative text-[#1e293b] text-[15px]">
        Influence ongoing research
      </p>
    </div>
  )
}

function Check2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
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

function Frame22() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <Check2 />
    </div>
  )
}

function Frame21() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <Frame22 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-w-px not-italic relative text-[#1e293b] text-[15px]">
        Join workshops and testing sessions
      </p>
    </div>
  )
}

function Check3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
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

function Frame24() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <Check3 />
    </div>
  )
}

function Frame23() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <Frame24 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-w-px not-italic relative text-[#1e293b] text-[15px]">
        Access pilot updates and insights
      </p>
    </div>
  )
}

function Check4() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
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

function Frame26() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <Check4 />
    </div>
  )
}

function Frame25() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <Frame26 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-w-px not-italic relative text-[#1e293b] text-[15px]">
        Be recognised as an early contributor
      </p>
    </div>
  )
}

function Check5() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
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

function Frame28() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <Check5 />
    </div>
  )
}

function Frame27() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full"
      data-name="Frame"
    >
      <Frame28 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium',sans-serif] font-medium leading-[normal] min-w-px not-italic relative text-[#1e293b] text-[15px]">
        Help build a fairer sponsorship ecosystem
      </p>
    </div>
  )
}

function Frame16() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full"
      data-name="Frame"
    >
      <Frame17 />
      <Frame19 />
      <Frame21 />
      <Frame23 />
      <Frame25 />
      <Frame27 />
    </div>
  )
}

function Frame15() {
  return (
    <div
      className="bg-[#f5f3ff] content-stretch flex flex-col gap-[32px] items-start p-[48px] relative rounded-bl-[32px] rounded-tr-[32px] shrink-0 w-[477px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[0] not-italic relative shrink-0 text-[#0a0a14] text-[24px] w-full">
        <span className="leading-[1.3]">{`As a `}</span>
        <span className="leading-[1.3] text-[#7c3aed]">
          Founding Contributor
        </span>
        <span className="leading-[1.3]">{`, you'll`}</span>
      </p>
      <Frame16 />
    </div>
  )
}

function Form() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div
        aria-hidden
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none"
      >
        <img
          alt=""
          className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-cover size-full"
          src={imgForm}
        />
        <div className="absolute bg-[rgba(10,10,20,0.85)] bg-clip-padding border-0 border-[transparent] border-solid inset-0" />
      </div>
      <div className="flex flex-row items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[80px] items-center justify-center px-[80px] py-[120px] relative size-full">
          <Frame13 />
          <Frame15 />
        </div>
      </div>
    </div>
  )
}

function ParagraphMargin6() {
  return (
    <div className="relative shrink-0" data-name="Paragraph:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[18px] not-italic relative shrink-0 text-[#f5c518] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap">
          THE FUTURE OF SPONSORSHIP
        </p>
      </div>
    </div>
  )
}

function Heading1() {
  return (
    <div
      className="h-[127px] max-w-[720px] relative shrink-0 w-[720px]"
      data-name="Heading 2"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center max-w-[inherit] pb-[16px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[48px] text-center text-white tracking-[-0.4984px] uppercase whitespace-nowrap">
          <p className="leading-[55.2px] mb-0">Talent is everywhere.</p>
          <p className="leading-[55.2px]">Opportunity should be too.</p>
        </div>
      </div>
    </div>
  )
}

function ParagraphMargin7() {
  return (
    <div className="relative shrink-0" data-name="Paragraph:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[32px] relative size-full">
        <p
          className="[word-break:break-word] font-['Inter:Italic',sans-serif] font-normal italic leading-[28px] relative shrink-0 text-[18px] text-[rgba(255,255,255,0.6)] text-center tracking-[-0.8795px] w-[720px]"
          style={{ fontVariationSettings: '"slnt" -14' }}
        >{`Pektus is building a research-led model for transparent, measurable sponsorship—starting in Leeds and designed to scale. If you believe sport should reward potential as much as visibility, we'd love to build it with you.`}</p>
      </div>
    </div>
  )
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d="M3.33333 8H12.6667"
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d={svgPaths.p1d405500}
            id="Vector_2"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  )
}

function Button3() {
  return (
    <div
      className="bg-[#4f39f6] drop-shadow-[0px_20px_6.25px_rgba(49,44,133,0.5)] h-[60px] relative rounded-[16777200px] shrink-0"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center px-[32px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white tracking-[-0.3125px] whitespace-nowrap">
          Join the Pilot
        </p>
        <Icon1 />
      </div>
    </div>
  )
}

function Link() {
  return (
    <div
      className="h-[60px] relative rounded-[16777200px] shrink-0"
      data-name="Link"
    >
      <div
        aria-hidden
        className="absolute border-2 border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[16777200px]"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[34px] py-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white tracking-[-0.3125px] whitespace-nowrap">
          Read our Research
        </p>
      </div>
    </div>
  )
}

function Container35() {
  return (
    <div className="h-[84px] relative shrink-0 w-[412px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start pb-[24px] relative size-full">
        <Button3 />
        <Link />
      </div>
    </div>
  )
}

function Container34() {
  return (
    <div
      className="absolute content-stretch flex flex-col items-center left-0 px-[32px] py-[112px] top-0 w-[1440px]"
      data-name="Container"
    >
      <ParagraphMargin6 />
      <Heading1 />
      <ParagraphMargin7 />
      <Container35 />
      <p
        className="[word-break:break-word] font-['Inter:Italic',sans-serif] font-normal italic leading-[28px] relative shrink-0 text-[18px] text-[rgba(255,255,255,0.6)] text-center tracking-[-0.4395px] whitespace-nowrap"
        style={{ fontVariationSettings: '"slnt" -14' }}
      >
        Built with athletes • Guided by research • Measured through impact
      </p>
    </div>
  )
}

function SharedCta() {
  return (
    <div
      className="h-[612px] relative shrink-0 w-[1440px]"
      data-name="SharedCTA"
    >
      <div
        aria-hidden
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none"
      >
        <img
          alt=""
          className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-cover size-full"
          src={imgSharedCta}
        />
        <div
          className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(10, 10, 20, 0.95) 0%, rgba(13, 12, 28, 0.94) 7.1429%, rgba(15, 15, 35, 0.937) 14.286%, rgba(18, 17, 43, 0.93) 21.429%, rgba(21, 20, 51, 0.92) 28.571%, rgba(24, 22, 60, 0.914) 35.714%, rgba(27, 24, 68, 0.906) 42.857%, rgba(30, 26, 77, 0.9) 50%, rgba(27, 24, 68, 0.906) 57.143%, rgba(24, 22, 60, 0.914) 64.286%, rgba(21, 20, 51, 0.92) 71.429%, rgba(18, 17, 43, 0.93) 78.571%, rgba(15, 15, 35, 0.937) 85.714%, rgba(13, 12, 28, 0.94) 92.857%, rgba(10, 10, 20, 0.95) 100%)",
          }}
        />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Container34 />
      </div>
    </div>
  )
}

function PilotHomePage() {
  return (
    <div
      className="bg-[#0a0a14] min-h-[662px] relative shrink-0 w-full"
      data-name="PilotHomePage"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-h-[inherit] relative size-full">
        <HeroSection />
        <IspSection />
        <ContributorSection />
        <Form />
        <SharedCta />
      </div>
    </div>
  )
}

function MainContent() {
  return (
    <div className="relative shrink-0 w-full" data-name="Main Content">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <PilotHomePage />
      </div>
    </div>
  )
}

function ImagePektus() {
  return (
    <div
      className="relative rounded-bl-[6px] rounded-tr-[6px] shrink-0 size-[32px]"
      data-name="Image (Pektus)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-bl-[6px] rounded-tr-[6px] size-full"
        src={imgImagePektus}
      />
    </div>
  )
}

function Text() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[28px] not-italic relative shrink-0 text-[20px] text-white tracking-[0.0508px] whitespace-nowrap">
          PEKTUS
        </p>
      </div>
    </div>
  )
}

function Container39() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <ImagePektus />
        <Text />
      </div>
    </div>
  )
}

function Paragraph15() {
  return (
    <div
      className="max-w-[320px] relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start max-w-[inherit] pt-[12px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] not-italic relative shrink-0 text-[#99a1af] text-[14px] tracking-[-0.1504px] w-[278px]">{`The Impact Sponsorship Platform for Underserved & Emerging Athletes`}</p>
      </div>
    </div>
  )
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g clipPath="url(#clip0_6262_926)" id="Icon">
          <path
            d={svgPaths.p22916300}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d={svgPaths.p2c68500}
            id="Vector_2"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d="M11.6667 4.33333H11.6733"
            id="Vector_3"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_926">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function LinkPektusOnInstagram() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.1)] relative rounded-[10px] shrink-0"
      data-name="Link - Pektus on Instagram"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[8px] relative size-full">
        <Icon2 />
      </div>
    </div>
  )
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Icon">
          <path
            d={svgPaths.p14dc0c00}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d="M4 6H1.33333V14H4V6Z"
            id="Vector_2"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
          <path
            d={svgPaths.p342eb800}
            id="Vector_3"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.33333"
          />
        </g>
      </svg>
    </div>
  )
}

function LinkPektusOnLinkedIn() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.1)] relative rounded-[10px] shrink-0"
      data-name="Link - Pektus on LinkedIn"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[8px] relative size-full">
        <Icon3 />
      </div>
    </div>
  )
}

function Container40() {
  return (
    <div className="h-[52px] relative shrink-0 w-[278px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start pt-[20px] relative size-full">
        <LinkPektusOnInstagram />
        <LinkPektusOnLinkedIn />
      </div>
    </div>
  )
}

function Container38() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[175.5px] items-start left-0 top-0 w-[278px]"
      data-name="Container"
    >
      <Container39 />
      <Paragraph15 />
      <Container40 />
    </div>
  )
}

function Paragraph16() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#99a1af] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
          Platform
        </p>
      </div>
    </div>
  )
}

function Button4() {
  return (
    <div
      className="absolute h-[20px] left-0 top-[3px] w-[38.992px]"
      data-name="Button"
    >
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
        Home
      </p>
    </div>
  )
}

function ListItem() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button4 />
      </div>
    </div>
  )
}

function Button5() {
  return (
    <div
      className="absolute h-[20px] left-0 top-[3px] w-[39.828px]"
      data-name="Button"
    >
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
        About
      </p>
    </div>
  )
}

function ListItem1() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button5 />
    </div>
  )
}

function ListItemMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[10px] relative size-full">
        <ListItem1 />
      </div>
    </div>
  )
}

function Button6() {
  return (
    <div
      className="absolute h-[20px] left-0 top-[3px] w-[124.016px]"
      data-name="Button"
    >
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">{`Impact & UN SDGs`}</p>
    </div>
  )
}

function ListItem2() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button6 />
    </div>
  )
}

function ListItemMargin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[10px] relative size-full">
        <ListItem2 />
      </div>
    </div>
  )
}

function Button7() {
  return (
    <div
      className="absolute h-[20px] left-0 top-[3px] w-[46.578px]"
      data-name="Button"
    >
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
        Stories
      </p>
    </div>
  )
}

function ListItem3() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button7 />
    </div>
  )
}

function ListItemMargin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[10px] relative size-full">
        <ListItem3 />
      </div>
    </div>
  )
}

function List() {
  return (
    <div className="h-[142px] relative shrink-0 w-[278px]" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] relative size-full">
        <ListItem />
        <ListItemMargin />
        <ListItemMargin1 />
        <ListItemMargin2 />
      </div>
    </div>
  )
}

function Container41() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[175.5px] items-start left-[318px] top-0 w-[278px]"
      data-name="Container"
    >
      <Paragraph16 />
      <List />
    </div>
  )
}

function Paragraph17() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#99a1af] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">{`Trust & Governance`}</p>
      </div>
    </div>
  )
}

function Button8() {
  return (
    <div
      className="absolute h-[20px] left-0 top-[3px] w-[102.484px]"
      data-name="Button"
    >
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
        Pilot Disclaimer
      </p>
    </div>
  )
}

function ListItem4() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button8 />
      </div>
    </div>
  )
}

function Button9() {
  return (
    <div
      className="absolute h-[20px] left-0 top-[3px] w-[87.117px]"
      data-name="Button"
    >
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
        Terms of Use
      </p>
    </div>
  )
}

function ListItem5() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button9 />
    </div>
  )
}

function ListItemMargin3() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[10px] relative size-full">
        <ListItem5 />
      </div>
    </div>
  )
}

function Button10() {
  return (
    <div
      className="absolute h-[20px] left-0 top-[3px] w-[91.742px]"
      data-name="Button"
    >
      <p className="[word-break:break-word] absolute font-['Inter:Medium',sans-serif] font-medium leading-[20px] left-0 not-italic text-[#d1d5dc] text-[14px] top-[0.5px] tracking-[-0.1504px] whitespace-nowrap">
        Privacy Policy
      </p>
    </div>
  )
}

function ListItem6() {
  return (
    <div className="h-[24px] relative shrink-0 w-full" data-name="List Item">
      <Button10 />
    </div>
  )
}

function ListItemMargin4() {
  return (
    <div className="relative shrink-0 w-full" data-name="List Item:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[10px] relative size-full">
        <ListItem6 />
      </div>
    </div>
  )
}

function ListItem7() {
  return (
    <div className="h-[34px] relative shrink-0 w-[278px]" data-name="List Item">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[14px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[20px] not-italic relative shrink-0 text-[#99a1af] text-[14px] tracking-[-0.1504px] whitespace-nowrap">
          impact@pektus.co.uk
        </p>
      </div>
    </div>
  )
}

function List1() {
  return (
    <div className="h-[142px] relative shrink-0 w-[278px]" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] relative size-full">
        <ListItem4 />
        <ListItemMargin3 />
        <ListItemMargin4 />
        <ListItem7 />
      </div>
    </div>
  )
}

function Container42() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[175.5px] items-start left-[636px] top-0 w-[278px]"
      data-name="Container"
    >
      <Paragraph17 />
      <List1 />
    </div>
  )
}

function Paragraph18() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#f5c518] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
          Stay updated
        </p>
      </div>
    </div>
  )
}

function Paragraph19() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] not-italic relative shrink-0 text-[#99a1af] text-[14px] tracking-[-0.1504px] w-[278px]">
          Get the latest news as we build the future of fair sponsorship.
        </p>
      </div>
    </div>
  )
}

function EmailInput() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.1)] h-[42px] relative rounded-[16777200px] shrink-0 w-[278px]"
      data-name="Email Input"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center overflow-clip px-[17px] py-[11px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#6a7282] text-[14px] tracking-[-0.1504px] w-full">
          Enter your email
        </p>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[16777200px]"
      />
    </div>
  )
}

function Button11() {
  return (
    <div
      className="bg-[#4f39f6] relative rounded-[16777200px] shrink-0 w-[278px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[16px] py-[10px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Subscribe
        </p>
      </div>
    </div>
  )
}

function Container44() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[8px] items-start pt-[16px] relative size-full">
        <EmailInput />
        <Button11 />
      </div>
    </div>
  )
}

function Container43() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[175.5px] items-start left-[954px] max-w-[360px] min-w-[260px] top-0 w-[278px]"
      data-name="Container"
    >
      <Paragraph18 />
      <Paragraph19 />
      <Container44 />
    </div>
  )
}

function Container37() {
  return (
    <div className="h-[175.5px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container38 />
        <Container41 />
        <Container42 />
        <Container43 />
      </div>
    </div>
  )
}

function Button12() {
  return (
    <div
      className="absolute h-[24px] left-0 top-0 w-[122.898px]"
      data-name="Button"
    >
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[24px] left-[61px] not-italic text-[#99a1af] text-[16px] text-center top-[-0.5px] tracking-[-0.3125px] whitespace-nowrap">
        Pilot Disclaimer:
      </p>
    </div>
  )
}

function Paragraph20() {
  return (
    <div
      className="h-full max-w-[672px] relative shrink-0 w-[672px]"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Button12 />
        <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#6a7282] text-[12px] top-[4.5px] w-[672px]">{` Pektus is currently in early-access pilot mode. Features, partnerships, and data are subject to change.`}</p>
      </div>
    </div>
  )
}

function Paragraph21() {
  return (
    <div className="h-full relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#4a5565] text-[12px] whitespace-nowrap">
          © 2026 PEKTUS. All rights reserved.
        </p>
      </div>
    </div>
  )
}

function Container45() {
  return (
    <div
      className="content-stretch flex h-[68.5px] items-start justify-between pt-[25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <div
        aria-hidden
        className="absolute border-[rgba(255,255,255,0.1)] border-solid border-t inset-0 pointer-events-none"
      />
      <Paragraph20 />
      <Paragraph21 />
    </div>
  )
}

function ContainerMargin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[40px] relative size-full">
        <Container45 />
      </div>
    </div>
  )
}

function Container36() {
  return (
    <div
      className="max-w-[1280px] relative shrink-0 w-[1280px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start max-w-[inherit] px-[24px] py-[64px] relative size-full">
        <Container37 />
        <ContainerMargin2 />
      </div>
    </div>
  )
}

function Footer() {
  return (
    <div
      className="bg-gradient-to-b from-[#0a0a14] relative shrink-0 to-[#030712] w-full"
      data-name="Footer"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container36 />
      </div>
    </div>
  )
}

function RootLayoutInner() {
  return (
    <div
      className="min-h-[662px] relative shrink-0 w-full"
      data-name="RootLayoutInner"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-h-[inherit] relative size-full">
        <MainContent />
        <Footer />
      </div>
    </div>
  )
}

function Body() {
  return (
    <div className="relative shrink-0 w-[1440px]" data-name="Body">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <RootLayoutInner />
      </div>
    </div>
  )
}

function ImagePektus1() {
  return (
    <div
      className="relative rounded-bl-[6px] rounded-tr-[6px] shrink-0 size-[36px]"
      data-name="Image (Pektus)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none rounded-bl-[6px] rounded-tr-[6px] size-full"
        src={imgImagePektus}
      />
    </div>
  )
}

function Text1() {
  return (
    <div className="relative shrink-0" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['Montserrat:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[22px] text-center text-white tracking-[0.55px] whitespace-nowrap">
          PEKTUS
        </p>
      </div>
    </div>
  )
}

function ButtonPektusGoToHome() {
  return (
    <div
      className="absolute content-stretch flex gap-[10px] items-center left-0 top-[14px]"
      data-name="Button - Pektus — go to home"
    >
      <ImagePektus1 />
      <Text1 />
    </div>
  )
}

function Button13() {
  return (
    <div className="opacity-75 relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[4px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Home
        </p>
      </div>
    </div>
  )
}

function Text2() {
  return (
    <div
      className="absolute bg-white h-[2px] left-0 rounded-[16777200px] top-[26px] w-[39.75px]"
      data-name="Text"
    />
  )
}

function Button14() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[4px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Leeds
        </p>
        <Text2 />
      </div>
    </div>
  )
}

function Button15() {
  return (
    <div className="opacity-75 relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[4px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Impact
        </p>
      </div>
    </div>
  )
}

function Button16() {
  return (
    <div className="opacity-75 relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[4px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          About
        </p>
      </div>
    </div>
  )
}

function Button17() {
  return (
    <div className="opacity-75 relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[4px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Stories
        </p>
      </div>
    </div>
  )
}

function Container48() {
  return (
    <div
      className="absolute content-stretch flex gap-[24px] items-center justify-center left-[156.26px] top-[18px] w-[937.828px]"
      data-name="Container"
    >
      <Button13 />
      <Button14 />
      <Button15 />
      <Button16 />
      <Button17 />
    </div>
  )
}

function Button18() {
  return (
    <div
      className="absolute bg-[#7c3aed] content-stretch drop-shadow-[0px_10px_5px_rgba(0,0,0,0.15)] flex flex-col h-[40px] items-center justify-center left-[1110.09px] px-[16px] rounded-[16777200px] top-[12px]"
      data-name="Button"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
        Join the Pilot
      </p>
    </div>
  )
}

function Container47() {
  return (
    <div className="h-[64px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <ButtonPektusGoToHome />
        <Container48 />
        <Button18 />
      </div>
    </div>
  )
}

function Container46() {
  return (
    <div
      className="content-stretch flex flex-col items-start max-w-[1280px] px-[24px] relative shrink-0 w-[1280px]"
      data-name="Container"
    >
      <Container47 />
    </div>
  )
}

function ContainerMargin3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container46 />
      </div>
    </div>
  )
}

function Header() {
  return (
    <div
      className="absolute bg-[rgba(10,10,20,0.2)] left-0 top-0 w-[1440px]"
      data-name="Header"
    >
      <div
        aria-hidden
        className="absolute border-[rgba(255,255,255,0.05)] border-b border-solid inset-0 pointer-events-none"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px relative size-full">
        <ContainerMargin3 />
      </div>
    </div>
  )
}

export default function Leeds1() {
  return (
    <div
      className="bg-white content-stretch flex flex-col items-start relative size-full"
      data-name="Leeds 100"
    >
      <Body />
      <Header />
    </div>
  )
}
