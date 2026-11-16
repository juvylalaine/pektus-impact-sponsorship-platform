import svgPaths from "./svg-hw9m6w4mza"
import imgHero from "./e2152d1defda194296f1ac4ca7012551cfb99eca.png"
import imgImagePektus from "./bdd44c8a8f8812e19c5ddb6bcb1f819a63d6ec3c.png"
import imgImage from "./6a1cff7ca031631864eb654137e9aa224ef05bba.png"
import imgImage1 from "./1b8943682b86bd3e2459ed9d7f13da60c466b36d.png"
import imgImage2 from "./d0d5e2e50577f9b154bdadf23dde74e55bda39a5.png"
import imgImage3 from "./e5858d009820c2b5bc762b5f3addf6eafd400f1c.png"
import imgBadge from "./b87388c95218a4fe20fd9886ecfb498cac0dadf5.png"
import imgImageFemaleAthleteInAction from "./2cf2ff85c5d69c794cf424cf0e163e75c655ebdf.png"
import imgImage4 from "./d1e5f1a371e482e0129b47ed5e465ba957397361.png"
import imgDottedCircle from "./9c813a4a588da8820ff6caac30e863521df0a367.png"
import imgCenterNode from "./ce490dff9d660d1abdc9a913b4059fdde68c6cf2.png"
import imgImageAthletes from "./0775d11da46845b2f13909183fba6154210e7d2a.png"
import imgImageClubsAndTeams from "./78e4f31bb57bb814c7abb3334e5a1fa767279280.png"
import imgImageSponsorImpact from "./b669861c7407f9e0376f5de6ade95cac4f36e9fb.png"
import imgImageAthletes1 from "./cf0b99a94beaff1746939acbc8c91a3f4c046f76.png"
import imgImageAthletes2 from "./9c000acdceac1e0158f2941fa7bccc0c37291043.png"
import imgImageAthletes3 from "./37e93f75e554587003495954eeb4ae33955bd720.png"
import imgImage8 from "./19c9f6835eb0a7ede50779a6de3395636e1bd83e.png"
import imgSharedCta from "./8bf4ff04d6bd6332d3673d560962f72435e88d7c.png"

function ImagePektus() {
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

function Text() {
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

function Button() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <ImagePektus />
        <Text />
      </div>
    </div>
  )
}

function Text1() {
  return (
    <div
      className="absolute bg-white h-[2px] left-0 rounded-[16777200px] top-[26px] w-[39.75px]"
      data-name="Text"
    />
  )
}

function Button1() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[4px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Home
        </p>
        <Text1 />
      </div>
    </div>
  )
}

function Button2() {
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

function Button3() {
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

function Button4() {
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

function Container() {
  return (
    <div
      className="content-stretch flex gap-[24px] items-center justify-center relative shrink-0"
      data-name="Container"
    >
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
    </div>
  )
}

function ContainerAlign() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container:align">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container />
      </div>
    </div>
  )
}

function CtaButton() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch drop-shadow-[0px_10px_10px_rgba(0,0,0,0.15)] flex h-[40px] items-center justify-center px-[16px] relative rounded-[999px] shrink-0"
      data-name="CTA Button"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-left text-white whitespace-nowrap">
        Join the Pilot
      </p>
    </div>
  )
}

function NavCta() {
  return (
    <button className="cursor-pointer relative shrink-0" data-name="Nav CTA">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <CtaButton />
      </div>
    </button>
  )
}

function Header() {
  return (
    <div
      className="-translate-x-1/2 absolute content-stretch flex h-[64px] items-center justify-center left-[calc(50%+27px)] top-0 w-[1398px]"
      data-name="Header"
    >
      <Button />
      <ContainerAlign />
      <NavCta />
    </div>
  )
}

function Badge() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.07)] content-stretch flex items-center px-[12px] py-[8px] relative rounded-[999px] shrink-0"
      data-name="Badge"
    >
      <div
        aria-hidden
        className="absolute border border-[#f5c518] border-solid inset-0 pointer-events-none rounded-[999px]"
      />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.8)] uppercase whitespace-nowrap">
        🏆 Startup for Good Finalist • UK StartUp Awards
      </p>
    </div>
  )
}

function CtaPrimary() {
  return (
    <button
      className="bg-[#7c3aed] content-stretch cursor-pointer drop-shadow-[0px_10px_10px_rgba(0,0,0,0.15)] flex h-[48px] items-center justify-center px-[20px] relative rounded-[999px] shrink-0"
      data-name="CTA - Primary"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-left text-white whitespace-nowrap">
        Help Shape the Future of Fairer Sponsorship
      </p>
    </button>
  )
}

function CtaSecondary() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.07)] content-stretch flex h-[48px] items-center justify-center px-[20px] relative rounded-[999px] shrink-0 w-[248px]"
      data-name="CTA - Secondary"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[999px]"
      />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        Read our Research
      </p>
    </div>
  )
}

function CtAs() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-center relative shrink-0"
      data-name="CTAs"
    >
      <CtaPrimary />
      <CtaSecondary />
    </div>
  )
}

function Frame() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">
        ✓
      </p>
    </div>
  )
}

function ResearchLed() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
      data-name="Research-led"
    >
      <Frame />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#d6d6eb] text-[14px] whitespace-nowrap">
        Evidence-based
      </p>
    </div>
  )
}

function Frame2() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">
        ✓
      </p>
    </div>
  )
}

function Ethical() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
      data-name="Ethical"
    >
      <Frame2 />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#d6d6eb] text-[14px] whitespace-nowrap">
        Athlete-centred
      </p>
    </div>
  )
}

function Frame3() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">
        ✓
      </p>
    </div>
  )
}

function Transparent() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
      data-name="Transparent"
    >
      <Frame3 />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#d6d6eb] text-[14px] whitespace-nowrap">
        Sponsor-ready
      </p>
    </div>
  )
}

function Frame4() {
  return (
    <div
      className="bg-[#7c3aed] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap">
        ✓
      </p>
    </div>
  )
}

function ImpactFocused() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
      data-name="Impact-focused"
    >
      <Frame4 />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#d6d6eb] text-[14px] whitespace-nowrap">
        Transparent
      </p>
    </div>
  )
}

function TrustIndicators() {
  return (
    <div
      className="content-stretch flex gap-[20px] items-start relative shrink-0"
      data-name="Trust indicators"
    >
      <ResearchLed />
      <Ethical />
      <Transparent />
      <ImpactFocused />
    </div>
  )
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-[168px] top-[336px] w-[712px]">
      <Badge />
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[0px] text-white tracking-[-1.2px] whitespace-nowrap">
        <span className="leading-[1.1] text-[70px]">TALENT IS</span>
        <span className="leading-[1.1] text-[70px]">{` `}</span>
        <span className="leading-[1.1] text-[70px]">EVERYWHERE</span>
        <span className="leading-[1.1] text-[70px]">
          ,<br aria-hidden />
        </span>
        <span className="leading-[1.1] text-[#f5c518] text-[70px]">{`OPPORTUNITY ISN'T.`}</span>
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[20px] text-[rgba(255,255,255,0.7)] w-[min-content]">
        Building the infrastructure for transparent, measurable and equitable
        sports sponsorship—starting in Leeds and designed to scale globally.
      </p>
      <CtAs />
      <TrustIndicators />
    </div>
  )
}

function NowRecruitingBadge() {
  return (
    <button
      className="bg-[#7c3aed] content-stretch cursor-pointer flex items-center px-[10px] py-[6px] relative rounded-[999px] shrink-0"
      data-name="Now Recruiting Badge"
    >
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[12px] text-left text-white whitespace-nowrap">
        Join the Pilot
      </p>
    </button>
  )
}

function CardHeader() {
  return (
    <div
      className="content-stretch flex items-center justify-between relative shrink-0 w-full"
      data-name="Card Header"
    >
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">
        Launching in 2027
      </p>
      <NowRecruitingBadge />
    </div>
  )
}

function Frame5() {
  return (
    <div
      className="bg-[#7c3aed] relative rounded-[3px] shrink-0 size-[6px]"
      data-name="Frame"
    />
  )
}

function Item() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full"
      data-name="Item"
    >
      <Frame5 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[13px] text-[rgba(255,255,255,0.8)]">
        Athletes
      </p>
    </div>
  )
}

function Frame6() {
  return (
    <div
      className="bg-[#7c3aed] relative rounded-[3px] shrink-0 size-[6px]"
      data-name="Frame"
    />
  )
}

function Item1() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full"
      data-name="Item"
    >
      <Frame6 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[13px] text-[rgba(255,255,255,0.8)]">{`Clubs & Universities`}</p>
    </div>
  )
}

function Frame7() {
  return (
    <div
      className="bg-[#7c3aed] relative rounded-[3px] shrink-0 size-[6px]"
      data-name="Frame"
    />
  )
}

function Item2() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full"
      data-name="Item"
    >
      <Frame7 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[13px] text-[rgba(255,255,255,0.8)]">{`Businesses & Sponsors`}</p>
    </div>
  )
}

function Frame8() {
  return (
    <div
      className="bg-[#7c3aed] relative rounded-[3px] shrink-0 size-[6px]"
      data-name="Frame"
    />
  )
}

function Item3() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center relative shrink-0 w-full"
      data-name="Item"
    >
      <Frame8 />
      <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[normal] min-w-px not-italic relative text-[13px] text-[rgba(255,255,255,0.8)]">
        Community Partners
      </p>
    </div>
  )
}

function Checklist() {
  return (
    <div
      className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full"
      data-name="Checklist"
    >
      <Item />
      <Item1 />
      <Item2 />
      <Item3 />
    </div>
  )
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="arrow-right">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="arrow-right">
          <path
            d={svgPaths.p3bfa7a00}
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

function Link() {
  return (
    <button
      className="content-stretch cursor-pointer flex gap-[8px] items-center relative shrink-0"
      data-name="Link"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#7c3aed] text-[13px] text-left whitespace-nowrap">
        Be a founding partner
      </p>
      <ArrowRight />
    </button>
  )
}

function FloatingCard() {
  return (
    <div
      className="absolute backdrop-blur-[9px] bg-[rgba(11,16,32,0.2)] bottom-[70px] content-stretch flex flex-col gap-[14px] items-start p-[20px] right-[70px] rounded-[16px] w-[360px]"
      data-name="Floating Card"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.12)] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_18px_36px_0px_rgba(0,0,0,0.25)]"
      />
      <CardHeader />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.7)] w-[min-content]">
        Partner with us to build a more transparent, measurable sponsorship
        model for athletes and communities.
      </p>
      <Checklist />
      <Link />
    </div>
  )
}

function Hero() {
  return (
    <div
      className="h-[857px] min-h-[674.0999755859375px] relative shrink-0 w-full"
      data-name="Hero"
    >
      <div
        aria-hidden
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none"
      >
        <img
          alt=""
          className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-cover size-full"
          src={imgHero}
        />
        <div className="absolute bg-clip-padding bg-gradient-to-b border-0 border-[transparent] border-solid from-[rgba(56,56,56,0.8)] inset-0 to-[rgba(39,39,39,0.9)] via-1/2 via-[rgba(12,12,15,0.6)]" />
      </div>
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <Header />
        <Frame1 />
        <FloatingCard />
      </div>
    </div>
  )
}

function Image() {
  return (
    <div className="absolute left-0 size-[56px] top-0" data-name="image">
      <img
        alt=""
        className="absolute inset-0 max-w-none object-contain pointer-events-none size-full"
        src={imgImage}
      />
    </div>
  )
}

function UkStartupLogo() {
  return (
    <div
      className="overflow-clip relative rounded-[6px] shrink-0 size-[56px]"
      data-name="uk-startup-logo"
    >
      <Image />
    </div>
  )
}

function Text2() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.4] min-w-px not-italic relative"
      data-name="text"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#111827] text-[13px] w-full">
        UK StartUp Awards
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#6b7280] text-[12px] w-full">
        Finalist among 2,100 startups
      </p>
    </div>
  )
}

function AwardItem() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div
        className="flex-[1_0_0] h-full min-w-px relative"
        data-name="award-item"
      >
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[14px] items-center px-[16px] py-[8px] relative size-full">
            <UkStartupLogo />
            <Text2 />
          </div>
        </div>
      </div>
    </div>
  )
}

function VDivider() {
  return (
    <div
      className="bg-[#e5e7eb] h-[60px] relative shrink-0 w-px"
      data-name="v-divider"
    />
  )
}

function Image1() {
  return (
    <div
      className="absolute h-[48px] left-[-0.2px] top-0 w-[57px]"
      data-name="image"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <img
          alt=""
          className="absolute h-[122.92%] left-[-2.63%] max-w-none top-0 w-[103.51%]"
          src={imgImage1}
        />
      </div>
    </div>
  )
}

function CekeLogo() {
  return (
    <div
      className="overflow-clip relative rounded-bl-[6px] rounded-br-[8px] rounded-tl-[6px] rounded-tr-[6px] shrink-0 size-[56px]"
      data-name="ceke-logo"
    >
      <Image1 />
    </div>
  )
}

function Text3() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.4] min-w-px not-italic relative"
      data-name="text"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#111827] text-[13px] w-full">
        Social Enterprise Awards
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#6b7280] text-[12px] w-full">
        3rd Place
      </p>
    </div>
  )
}

function AwardItem1() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div
        className="flex-[1_0_0] h-full min-w-px relative"
        data-name="award-item"
      >
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[14px] items-center px-[16px] py-[8px] relative size-full">
            <CekeLogo />
            <Text3 />
          </div>
        </div>
      </div>
    </div>
  )
}

function VDivider1() {
  return (
    <div
      className="bg-[#e5e7eb] h-[60px] relative shrink-0 w-px"
      data-name="v-divider"
    />
  )
}

function Image2() {
  return (
    <div className="absolute left-0 size-[56px] top-0" data-name="image">
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImage2}
      />
    </div>
  )
}

function KnowledgeExchangeLogo() {
  return (
    <div
      className="overflow-clip relative rounded-[6px] shrink-0 size-[56px]"
      data-name="knowledge-exchange-logo"
    >
      <Image2 />
    </div>
  )
}

function Text4() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.4] min-w-px not-italic relative"
      data-name="text"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#111827] text-[13px] w-full">
        Pitch-Off Competition
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#6b7280] text-[12px] w-full">
        Winner
      </p>
    </div>
  )
}

function AwardItem2() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div
        className="flex-[1_0_0] h-full min-w-px relative"
        data-name="award-item"
      >
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[14px] items-center px-[16px] py-[8px] relative size-full">
            <KnowledgeExchangeLogo />
            <Text4 />
          </div>
        </div>
      </div>
    </div>
  )
}

function VDivider2() {
  return (
    <div
      className="bg-[#e5e7eb] h-[60px] relative shrink-0 w-px"
      data-name="v-divider"
    />
  )
}

function Image3() {
  return (
    <div className="absolute left-0 size-[56px] top-0" data-name="image">
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImage3}
      />
    </div>
  )
}

function LbuLogo() {
  return (
    <div
      className="overflow-clip relative rounded-[28px] shrink-0 size-[56px]"
      data-name="lbu-logo"
    >
      <Image3 />
    </div>
  )
}

function Text5() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.4] min-w-px not-italic relative"
      data-name="text"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#111827] text-[13px] w-full">
        MBA Sustainability Research
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#6b7280] text-[12px] w-full">
        Leeds Beckett University
      </p>
    </div>
  )
}

function AwardItem3() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div
        className="flex-[1_0_0] h-full min-w-px relative"
        data-name="award-item"
      >
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[14px] items-center px-[16px] py-[8px] relative size-full">
            <LbuLogo />
            <Text5 />
          </div>
        </div>
      </div>
    </div>
  )
}

function VDivider3() {
  return (
    <div
      className="bg-[#e5e7eb] h-[60px] relative shrink-0 w-px"
      data-name="v-divider"
    />
  )
}

function Badge1() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[56px]"
      data-name="badge"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-[8px] size-full"
        src={imgBadge}
      />
    </div>
  )
}

function Text6() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.4] min-w-px not-italic relative"
      data-name="text"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#111827] text-[13px] w-full">
        4 Published Research Papers
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#6b7280] text-[12px] w-full">
        On sports and social impact
      </p>
    </div>
  )
}

function AwardItem4() {
  return (
    <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
      <div
        className="flex-[1_0_0] h-full min-w-px relative"
        data-name="award-item"
      >
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[14px] items-center px-[16px] py-[8px] relative size-full">
            <Badge1 />
            <Text6 />
          </div>
        </div>
      </div>
    </div>
  )
}

function AwardsRow() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0 w-full"
      data-name="awards-row"
    >
      <AwardItem />
      <VDivider />
      <AwardItem1 />
      <VDivider1 />
      <AwardItem2 />
      <VDivider2 />
      <AwardItem3 />
      <VDivider3 />
      <AwardItem4 />
    </div>
  )
}

function TrustedRecognised() {
  return (
    <div
      className="bg-gradient-to-r from-[#e3e3fe] relative shrink-0 to-[#e6bb23] w-full"
      data-name="Trusted & Recognised"
    >
      <div className="flex flex-col items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center px-[120px] py-[34px] relative size-full">
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#7c3aed] text-[14px] text-center tracking-[8.4px] uppercase w-full">
            Research-backed. Industry-recognised.
          </p>
          <AwardsRow />
        </div>
      </div>
    </div>
  )
}

function Container5() {
  return (
    <div
      className="absolute bg-[#e0e7ff] content-stretch flex items-center justify-center left-0 px-[15px] py-[3px] rounded-[16777200px] top-[1.5px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#432dd7] text-[12px] tracking-[0.6px] uppercase whitespace-nowrap">{`So we're building a better way.`}</p>
    </div>
  )
}

function Container4() {
  return (
    <div className="h-[45.5px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container5 />
      </div>
    </div>
  )
}

function Heading() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[60px] not-italic relative shrink-0 text-[#101828] text-[48px] tracking-[0.3516px] w-[584px]">
          Building the Future of Impact Sponsorship
        </p>
      </div>
    </div>
  )
}

function Paragraph() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[29.25px] not-italic relative shrink-0 text-[18px] text-black tracking-[-0.4395px] w-[584px]">
          Pektus is developing the infrastructure for impact sponsorship:
          connecting emerging athletes with organisations through transparent
          funding, measurable outcomes, and trusted partnerships.
        </p>
      </div>
    </div>
  )
}

function Paragraph1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[24px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[26px] not-italic relative shrink-0 text-[#6a7282] text-[16px] tracking-[-0.3125px] w-[584px]">
          Traditional sponsorship rewards visibility. Pektus is building a
          research-led alternative that helps organisations invest in overlooked
          talent while creating measurable value for athletes and communities.
        </p>
      </div>
    </div>
  )
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath="url(#clip0_6262_881)" id="Icon">
          <path
            d={svgPaths.p14d24500}
            id="Vector"
            stroke="var(--stroke-0, #00C950)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
          <path
            d={svgPaths.p3e012060}
            id="Vector_2"
            stroke="var(--stroke-0, #00C950)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_881">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function IconMargin() {
  return (
    <div className="relative shrink-0" data-name="Icon:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pt-[2px] relative size-full">
        <Icon />
      </div>
    </div>
  )
}

function Paragraph2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] tracking-[-0.1504px] whitespace-nowrap">
          Fairer Access
        </p>
      </div>
    </div>
  )
}

function Paragraph3() {
  return (
    <div className="relative shrink-0 w-[199.07px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#6a7282] text-[12px] w-full">
          Supporting overlooked athletes through transparent opportunities.
        </p>
      </div>
    </div>
  )
}

function Container8() {
  return (
    <div className="relative shrink-0 w-[199.07px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph2 />
        <Paragraph3 />
      </div>
    </div>
  )
}

function Container7() {
  return (
    <div
      className="absolute content-stretch flex gap-[12px] items-start left-0 top-0 w-[284px]"
      data-name="Container"
    >
      <IconMargin />
      <Container8 />
    </div>
  )
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath="url(#clip0_6262_881)" id="Icon">
          <path
            d={svgPaths.p14d24500}
            id="Vector"
            stroke="var(--stroke-0, #00C950)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
          <path
            d={svgPaths.p3e012060}
            id="Vector_2"
            stroke="var(--stroke-0, #00C950)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_881">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function IconMargin1() {
  return (
    <div className="relative shrink-0" data-name="Icon:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pt-[2px] relative size-full">
        <Icon1 />
      </div>
    </div>
  )
}

function Paragraph4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] tracking-[-0.1504px] whitespace-nowrap">
          Trusted Partnerships
        </p>
      </div>
    </div>
  )
}

function Paragraph5() {
  return (
    <div
      className="h-[18px] relative shrink-0 w-[200.719px]"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#6a7282] text-[12px] w-full">
          Connecting organisations and athletes around shared values.
        </p>
      </div>
    </div>
  )
}

function Container10() {
  return (
    <div className="relative shrink-0 w-[200.719px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph4 />
        <Paragraph5 />
      </div>
    </div>
  )
}

function Container9() {
  return (
    <div
      className="absolute content-stretch flex gap-[12px] items-start left-[300px] top-0 w-[284px]"
      data-name="Container"
    >
      <IconMargin1 />
      <Container10 />
    </div>
  )
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath="url(#clip0_6262_881)" id="Icon">
          <path
            d={svgPaths.p14d24500}
            id="Vector"
            stroke="var(--stroke-0, #00C950)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
          <path
            d={svgPaths.p3e012060}
            id="Vector_2"
            stroke="var(--stroke-0, #00C950)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_881">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function IconMargin2() {
  return (
    <div className="relative shrink-0" data-name="Icon:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pt-[2px] relative size-full">
        <Icon2 />
      </div>
    </div>
  )
}

function Paragraph6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] tracking-[-0.1504px] whitespace-nowrap">
          Measurable Impact
        </p>
      </div>
    </div>
  )
}

function Paragraph7() {
  return (
    <div className="h-[18px] relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#6a7282] text-[12px] w-full">
          Building toward consistent impact reporting through the Pektus
          Framework™.
        </p>
      </div>
    </div>
  )
}

function Container12() {
  return (
    <div className="relative shrink-0 w-[252px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph6 />
        <Paragraph7 />
      </div>
    </div>
  )
}

function Container11() {
  return (
    <div
      className="absolute content-stretch flex gap-[12px] items-start left-0 top-[66px] w-[284px]"
      data-name="Container"
    >
      <IconMargin2 />
      <Container12 />
    </div>
  )
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath="url(#clip0_6262_881)" id="Icon">
          <path
            d={svgPaths.p14d24500}
            id="Vector"
            stroke="var(--stroke-0, #00C950)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
          <path
            d={svgPaths.p3e012060}
            id="Vector_2"
            stroke="var(--stroke-0, #00C950)"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.66667"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_881">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function IconMargin3() {
  return (
    <div className="relative shrink-0" data-name="Icon:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start pt-[2px] relative size-full">
        <Icon3 />
      </div>
    </div>
  )
}

function Paragraph8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] tracking-[-0.1504px] whitespace-nowrap">
          Community Outcomes
        </p>
      </div>
    </div>
  )
}

function Paragraph9() {
  return (
    <div
      className="h-[18px] relative shrink-0 w-[207.648px]"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[2px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[#6a7282] text-[12px] whitespace-nowrap">
          Creating lasting social value through sport.
        </p>
      </div>
    </div>
  )
}

function Container14() {
  return (
    <div className="relative shrink-0 w-[207.648px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Paragraph8 />
        <Paragraph9 />
      </div>
    </div>
  )
}

function Container13() {
  return (
    <div
      className="absolute content-stretch flex gap-[12px] items-start left-[300px] top-[66px] w-[284px]"
      data-name="Container"
    >
      <IconMargin3 />
      <Container14 />
    </div>
  )
}

function Container6() {
  return (
    <div className="h-[106px] relative shrink-0 w-full" data-name="Container">
      <Container7 />
      <Container9 />
      <Container11 />
      <Container13 />
    </div>
  )
}

function ContainerMargin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[19px] relative size-full">
        <Container6 />
      </div>
    </div>
  )
}

function Button5() {
  return (
    <div className="h-[56px] relative shrink-0 w-[104px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center pt-[32px] relative size-full">
        <button className="[word-break:break-word] block cursor-pointer font-['Inter:Bold',sans-serif] font-bold leading-[0] not-italic relative shrink-0 text-[#4f39f6] text-[16px] text-center tracking-[-0.3125px] whitespace-nowrap">
          <p className="leading-[24px]">
            Help Shape the Future of Fairer Sponsorship →
          </p>
        </button>
      </div>
    </div>
  )
}

function Container3() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0 w-[584px]"
      data-name="Container"
    >
      <Container4 />
      <Heading />
      <Paragraph />
      <Paragraph1 />
      <ContainerMargin1 />
      <Button5 />
    </div>
  )
}

function ImageFemaleAthleteInAction() {
  return (
    <div
      className="h-[438px] relative rounded-[24px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] shrink-0 w-full"
      data-name="Image (Female athlete in action)"
    >
      <div
        aria-hidden
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none rounded-[24px]"
      >
        <div className="absolute bg-[rgba(255,255,255,0)] bg-clip-padding border-0 border-[transparent] border-solid inset-0 rounded-[24px]" />
        <img
          alt=""
          className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-cover rounded-[24px] size-full"
          src={imgImageFemaleAthleteInAction}
        />
      </div>
    </div>
  )
}

function Paragraph10() {
  return (
    <div className="relative shrink-0" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[20px] not-italic relative shrink-0 text-[#101828] text-[14px] tracking-[-0.1504px] whitespace-nowrap">
          Built with athletes.
          <br aria-hidden />
          Guided by research.
          <br aria-hidden />
          Measured through impact.
        </p>
      </div>
    </div>
  )
}

function Container16() {
  return (
    <div
      className="absolute bg-white drop-shadow-[0px_20px_12.5px_rgba(0,0,0,0.1),0px_8px_5px_rgba(0,0,0,0.1)] left-[379px] rounded-[16px] top-[383.5px]"
      data-name="Container"
    >
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[16px]"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[25px] py-[17px] relative size-full">
        <Paragraph10 />
      </div>
    </div>
  )
}

function Paragraph11() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div
        aria-hidden
        className="absolute border-[#615fff] border-l-2 border-solid inset-0 pointer-events-none"
      />
      <div className="content-stretch flex flex-col items-start pl-[18px] relative size-full">
        <p
          className="[word-break:break-word] font-['Inter:Semi_Bold_Italic',sans-serif] font-semibold italic leading-[20px] relative shrink-0 text-[#522edd] text-[16px] tracking-[-0.1504px] w-[444px]"
          style={{ fontVariationSettings: '"slnt" -14' }}
        >
          More than a platform. Pektus is building the infrastructure for
          transparent, impact-driven sponsorship.
        </p>
      </div>
    </div>
  )
}

function ParagraphMargin() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <Paragraph11 />
      </div>
    </div>
  )
}

function Container15() {
  return (
    <div
      className="-translate-y-1/2 absolute content-stretch flex flex-col gap-[39px] items-start justify-center left-[634px] top-[calc(50%-0.25px)] w-[584px]"
      data-name="Container"
    >
      <ImageFemaleAthleteInAction />
      <Container16 />
      <ParagraphMargin />
    </div>
  )
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[50px] items-start relative size-full">
        <Container3 />
        <Container15 />
      </div>
    </div>
  )
}

function Container1() {
  return (
    <div
      className="content-stretch flex flex-col items-start max-w-[1280px] px-[24px] relative shrink-0 w-[1280px]"
      data-name="Container"
    >
      <Container2 />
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

function Isp() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="ISP">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[96px] relative size-full">
        <ContainerMargin />
      </div>
    </div>
  )
}

function DollarSign() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="dollar-sign">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="dollar-sign">
          <path
            d={svgPaths.p1a89cc00}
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

function IconContainer() {
  return (
    <div
      className="bg-[#312c85] content-stretch flex flex-col items-center justify-center relative rounded-[28px] shrink-0 size-[56px]"
      data-name="Icon Container 1"
    >
      <DollarSign />
    </div>
  )
}

function CardText() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center not-italic relative shrink-0"
      data-name="Card Text 1"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        Financial Barriers
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-w-full relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] w-[min-content]">
        Transport, fees, food, equipment and more.
      </p>
    </div>
  )
}

function FlowCard() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[190px] items-center px-[24px] py-[28px] relative rounded-bl-[50px] rounded-tr-[50px] shrink-0 w-[230px]"
      data-name="Flow Card 1"
    >
      <div
        aria-hidden
        className="absolute border border-[#2d2d4e] border-solid inset-0 pointer-events-none rounded-bl-[50px] rounded-tr-[50px]"
      />
      <IconContainer />
      <CardText />
    </div>
  )
}

function ChevronRight() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="chevron-right">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="chevron-right">
          <path
            d="M9 18L15 12L9 6"
            id="Vector"
            stroke="var(--stroke-0, #7C86FF)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Arrow() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[48px]">
      <ChevronRight />
    </div>
  )
}

function Lock() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="lock">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="lock">
          <path
            d={svgPaths.p11ea5e80}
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

function IconContainer1() {
  return (
    <div
      className="bg-[#312c85] content-stretch flex flex-col items-center justify-center relative rounded-[28px] shrink-0 size-[56px]"
      data-name="Icon Container 2"
    >
      <Lock />
    </div>
  )
}

function CardText1() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center not-italic relative shrink-0"
      data-name="Card Text 2"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        Limited Access
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-w-full relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] w-[min-content]">
        Few connections.
        <br aria-hidden />
        Unequal visibility.
      </p>
    </div>
  )
}

function FlowCard1() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[190px] items-center px-[24px] py-[28px] relative rounded-bl-[50px] rounded-tr-[50px] shrink-0 w-[230px]"
      data-name="Flow Card 2"
    >
      <div
        aria-hidden
        className="absolute border border-[#2d2d4e] border-solid inset-0 pointer-events-none rounded-bl-[50px] rounded-tr-[50px]"
      />
      <IconContainer1 />
      <CardText1 />
    </div>
  )
}

function ChevronRight1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="chevron-right">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="chevron-right">
          <path
            d="M9 18L15 12L9 6"
            id="Vector"
            stroke="var(--stroke-0, #7C86FF)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Arrow1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[48px]">
      <ChevronRight1 />
    </div>
  )
}

function UserX() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="user-x">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="user-x">
          <path
            d={svgPaths.p28edcd00}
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

function IconContainer2() {
  return (
    <div
      className="bg-[#312c85] content-stretch flex flex-col items-center justify-center relative rounded-[28px] shrink-0 size-[56px]"
      data-name="Icon Container 3"
    >
      <UserX />
    </div>
  )
}

function CardText2() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center not-italic relative shrink-0"
      data-name="Card Text 3"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        Athletes Dropout
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-w-full relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] w-[min-content]">
        Talent leaves.
        <br aria-hidden />
        Dreams cut short.
      </p>
    </div>
  )
}

function FlowCard2() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[190px] items-center px-[24px] py-[28px] relative rounded-bl-[50px] rounded-tr-[50px] shrink-0 w-[230px]"
      data-name="Flow Card 3"
    >
      <div
        aria-hidden
        className="absolute border border-[#2d2d4e] border-solid inset-0 pointer-events-none rounded-bl-[50px] rounded-tr-[50px]"
      />
      <IconContainer2 />
      <CardText2 />
    </div>
  )
}

function ChevronRight2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="chevron-right">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="chevron-right">
          <path
            d="M9 18L15 12L9 6"
            id="Vector"
            stroke="var(--stroke-0, #7C86FF)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Arrow2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[48px]">
      <ChevronRight2 />
    </div>
  )
}

function Users() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="users">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="users">
          <path
            d={svgPaths.pa7b9c80}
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

function IconContainer3() {
  return (
    <div
      className="bg-[#312c85] content-stretch flex flex-col items-center justify-center relative rounded-[28px] shrink-0 size-[56px]"
      data-name="Icon Container 4"
    >
      <Users />
    </div>
  )
}

function CardText3() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-center not-italic relative shrink-0"
      data-name="Card Text 4"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[22px] relative shrink-0 text-[16px] text-center text-white whitespace-nowrap">
        Communities Lose
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[36px] leading-[18px] relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] w-[134px]">
        Less participation and future leaders.
      </p>
    </div>
  )
}

function FlowCard3() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] h-[190px] items-center px-[24px] py-[28px] relative rounded-bl-[50px] rounded-tr-[50px] shrink-0 w-[230px]"
      data-name="Flow Card 4"
    >
      <div
        aria-hidden
        className="absolute border border-[#2d2d4e] border-solid inset-0 pointer-events-none rounded-bl-[50px] rounded-tr-[50px]"
      />
      <IconContainer3 />
      <CardText3 />
    </div>
  )
}

function FlowCards() {
  return (
    <div className="h-[200px] relative shrink-0 w-full" data-name="Flow Cards">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center relative size-full">
        <FlowCard />
        <Arrow />
        <FlowCard1 />
        <Arrow1 />
        <FlowCard2 />
        <Arrow2 />
        <FlowCard3 />
      </div>
    </div>
  )
}

function AlertCircle() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="alert-circle">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g clipPath="url(#clip0_6262_857)" id="alert-circle">
          <path
            d={svgPaths.p2d6ce00}
            id="Vector"
            stroke="var(--stroke-0, #7C86FF)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_857">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function QuoteBanner() {
  return (
    <div
      className="bg-[#1e1b4b] relative rounded-[100px] shrink-0"
      data-name="Quote Banner"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[18px] items-center justify-center px-[28px] py-[20px] relative size-full">
        <AlertCircle />
        <p className="[word-break:break-word] font-['Inter:Semi_Bold_Italic',sans-serif] font-semibold italic leading-[24px] relative shrink-0 text-[#a3b3ff] text-[16px] text-center whitespace-nowrap">{`This is not a talent and funding shortage. It's a structural access failure.`}</p>
      </div>
    </div>
  )
}

function Container17() {
  return (
    <div
      className="content-stretch flex flex-col gap-[13px] items-center justify-center px-[24px] relative shrink-0"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#f5c518] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
        THE PROBLEM
      </p>
      <div className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[40px] text-center text-white tracking-[1.4px] whitespace-nowrap">
        <p className="leading-[48px] mb-0 whitespace-pre">{`Potential is lost. `}</p>
        <p className="leading-[48px] text-[#7c3aed] whitespace-pre">
          Opportunities are uneven.
        </p>
      </div>
      <FlowCards />
      <QuoteBanner />
    </div>
  )
}

function ContainerMargin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container17 />
      </div>
    </div>
  )
}

function TheProblem() {
  return (
    <div
      className="relative shrink-0 w-full"
      style={{
        backgroundImage:
          "linear-gradient(108.528deg, rgba(167, 161, 255, 0.2) 0%, rgba(11, 10, 31, 0.2) 104.57%)",
      }}
      data-name="THE PROBLEM"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[80px] relative size-full">
        <ContainerMargin2 />
      </div>
    </div>
  )
}

function Paragraph12() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div
        aria-hidden
        className="absolute border-[#615fff] border-l-2 border-solid inset-0 pointer-events-none"
      />
      <div className="content-stretch flex flex-col items-start pl-[18px] relative size-full">
        <p
          className="[word-break:break-word] font-['Inter:Semi_Bold_Italic',sans-serif] font-semibold italic leading-[20px] relative shrink-0 text-[#522edd] text-[14px] tracking-[-0.1504px] w-[444px]"
          style={{ fontVariationSettings: '"slnt" -14' }}
        >
          Pektus connects athletes, communities and organizations through
          verified needs, shared values and measurable impact.
        </p>
      </div>
    </div>
  )
}

function ParagraphMargin1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[12px] relative size-full">
        <Paragraph12 />
      </div>
    </div>
  )
}

function Container19() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-[584px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#7c3aed] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
        OUR SOLUTION
      </p>
      <div className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold h-[240px] leading-[0] not-italic relative shrink-0 text-[#0f0f1e] text-[48px] tracking-[0.3516px] w-[467px]">
        <p className="leading-[60px] mb-0">A new model for fair sponsorship.</p>
        <p className="mb-0">
          <span className="leading-[60px]">{`Built on `}</span>
          <span className="leading-[60px] text-[#522edd]">trust</span>
          <span className="leading-[60px]">,</span>
        </p>
        <p>
          <span className="leading-[60px]">{`driven by `}</span>
          <span className="leading-[60px] text-[#522fdb]">impact</span>
          <span className="leading-[60px]">.</span>
        </p>
      </div>
      <ParagraphMargin1 />
    </div>
  )
}

function Container18() {
  return (
    <div
      className="content-stretch flex items-center justify-center py-[3px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container19 />
      <div
        className="h-[343px] relative rounded-bl-[40px] rounded-tr-[40px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[802px]"
        data-name="image 4"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[40px] rounded-tr-[40px] size-full"
          src={imgImage4}
        />
      </div>
    </div>
  )
}

function ContainerMargin3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container18 />
      </div>
    </div>
  )
}

function OurSolution() {
  return (
    <div
      className="bg-[#fdfffd] relative shrink-0 w-full"
      data-name="OUR SOLUTION"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[96px] relative size-full">
        <ContainerMargin3 />
      </div>
    </div>
  )
}

function Paragraph13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#f5c518] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">
          CONNECTED FOR IMPACT
        </p>
      </div>
    </div>
  )
}

function Heading1() {
  return (
    <div className="h-[52px] relative shrink-0 w-[848px]" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[36px] not-italic relative shrink-0 text-[#4f39f6] text-[30px] tracking-[0.3955px] whitespace-nowrap">
          Every role matters. Every connection creates impact.
        </p>
      </div>
    </div>
  )
}

function CenterNode() {
  return (
    <div
      className="absolute left-[356px] rounded-bl-[30px] rounded-tr-[30px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.12)] size-[100px] top-[140.5px]"
      data-name="Center Node"
    >
      <img
        alt=""
        className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-bl-[30px] rounded-tr-[30px] size-full"
        src={imgCenterNode}
      />
    </div>
  )
}

function Frame9() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start not-italic pl-[18px] pr-[12px] py-[10px] relative shrink-0 w-[218px]"
      data-name="Frame"
    >
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[16px] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
        Athletes
      </p>
      <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#344054] text-[11px] w-[min-content]">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] mb-0">
          Pursuing opportunity
        </p>
        <p className="leading-[15px]">Emerging talent seeking support.</p>
      </div>
    </div>
  )
}

function Frame10() {
  return (
    <div
      className="absolute bg-[#4f39f6] content-stretch flex flex-col items-center justify-center left-[222px] rounded-[24px] size-[48px] top-[12px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        01
      </p>
    </div>
  )
}

function Card01Athletes() {
  return (
    <div
      className="absolute bg-[rgba(79,57,246,0.15)] content-stretch flex h-[82.5px] items-center left-[10px] rounded-bl-[30px] rounded-tr-[30px] top-[48px] w-[270px]"
      data-name="Card 01 Athletes"
    >
      <Frame9 />
      <Frame10 />
    </div>
  )
}

function Frame11() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start not-italic pl-[18px] pr-[12px] py-[10px] relative shrink-0 w-[218px]"
      data-name="Frame"
    >
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[16px] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
        Club / Team
      </p>
      <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#344054] text-[11px] w-[min-content]">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] mb-0">
          Developing athletes
        </p>
        <p className="leading-[15px]">
          Building stronger sporting communities.
        </p>
      </div>
    </div>
  )
}

function Frame12() {
  return (
    <div
      className="absolute bg-[#e05a3a] content-stretch flex flex-col items-center justify-center left-[222px] rounded-[24px] size-[48px] top-[12px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        02
      </p>
    </div>
  )
}

function Card02ClubTeam() {
  return (
    <div
      className="absolute bg-[#f5c5b8] content-stretch flex h-[82.5px] items-center left-[10px] rounded-bl-[30px] rounded-tr-[30px] top-[154px] w-[270px]"
      data-name="Card 02 Club Team"
    >
      <Frame11 />
      <Frame12 />
    </div>
  )
}

function Frame13() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start not-italic pl-[18px] pr-[12px] py-[12px] relative shrink-0 w-[218px]"
      data-name="Frame"
    >
      <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[16px] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">{`Community & Supporters`}</p>
      <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#344054] text-[11px] w-[min-content]">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] mb-0">
          Championing potential
        </p>
        <p className="leading-[15px]">Volunteers, mentors and advocates.</p>
      </div>
    </div>
  )
}

function Frame14() {
  return (
    <div
      className="absolute bg-[#2aacaa] content-stretch flex flex-col items-center justify-center left-[222px] rounded-[24px] size-[48px] top-[16px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        03
      </p>
    </div>
  )
}

function Card03Community() {
  return (
    <div
      className="absolute bg-[#b2e8e8] content-stretch flex h-[88.5px] items-center left-[10px] rounded-bl-[30px] rounded-tr-[30px] top-[260px] w-[270px]"
      data-name="Card 03 Community"
    >
      <Frame13 />
      <Frame14 />
    </div>
  )
}

function Frame15() {
  return (
    <div
      className="absolute bg-[#c8950a] content-stretch flex flex-col items-center justify-center left-0 rounded-[24px] size-[48px] top-[12px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        04
      </p>
    </div>
  )
}

function Frame16() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Frame">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start not-italic pl-[58px] pr-[18px] py-[10px] relative size-full">
        <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[16px] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
          Sponsor / Business
        </p>
        <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#344054] text-[11px] w-[min-content]">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] mb-0">
            Creating impact
          </p>
          <p className="leading-[15px]">Investing in people and purpose.</p>
        </div>
      </div>
    </div>
  )
}

function Card04Sponsor() {
  return (
    <div
      className="absolute bg-[#f5e4a0] content-stretch flex h-[72px] items-center left-[532px] rounded-br-[30px] rounded-tl-[30px] top-[48px] w-[270px]"
      data-name="Card 04 Sponsor"
    >
      <Frame15 />
      <Frame16 />
    </div>
  )
}

function Frame17() {
  return (
    <div
      className="absolute bg-[#5daa4a] content-stretch flex flex-col items-center justify-center left-0 rounded-[24px] size-[48px] top-[16px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        05
      </p>
    </div>
  )
}

function Frame18() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Frame">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start not-italic pl-[58px] pr-[18px] py-[12px] relative size-full">
        <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[16px] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
          Organisation / Foundation
        </p>
        <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#344054] text-[11px] w-[min-content]">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] mb-0">
            Driving change
          </p>
          <p className="leading-[15px]">
            Education, research and community programmes.
          </p>
        </div>
      </div>
    </div>
  )
}

function Card05Organisation() {
  return (
    <div
      className="absolute bg-[#d4edcc] content-stretch flex h-[80px] items-center left-[532px] rounded-br-[30px] rounded-tl-[30px] top-[154px] w-[270px]"
      data-name="Card 05 Organisation"
    >
      <Frame17 />
      <Frame18 />
    </div>
  )
}

function Frame19() {
  return (
    <div
      className="absolute bg-[#2563eb] content-stretch flex flex-col items-center justify-center left-0 rounded-[24px] size-[48px] top-[12px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        06
      </p>
    </div>
  )
}

function Frame20() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Frame">
      <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start not-italic pl-[58px] pr-[18px] py-[10px] relative size-full">
        <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[16px] relative shrink-0 text-[#101828] text-[13px] whitespace-nowrap">
          Sports Professional
        </p>
        <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#344054] text-[11px] w-[min-content]">
          <p className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] mb-0">
            Sharing expertise
          </p>
          <p className="leading-[15px]">
            Coaches, officials and practitioners.
          </p>
        </div>
      </div>
    </div>
  )
}

function Card06SportsPro() {
  return (
    <div
      className="absolute bg-[#b8d4f5] content-stretch flex h-[72px] items-center left-[532px] rounded-br-[30px] rounded-tl-[30px] top-[268px] w-[270px]"
      data-name="Card 06 Sports Pro"
    >
      <Frame19 />
      <Frame20 />
    </div>
  )
}

function HubAndSpokeDiagram() {
  return (
    <div
      className="h-[380px] relative shrink-0 w-[812px]"
      data-name="Hub-and-Spoke Diagram"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid overflow-clip relative rounded-[inherit] size-full">
        <div
          className="absolute left-[306px] size-[200px] top-[90px]"
          data-name="Dotted Circle"
        >
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            height="200"
            src={imgDottedCircle}
            width="200"
          />
        </div>
        <CenterNode />
        <Card01Athletes />
        <div
          className="absolute left-[351px] size-[10px] top-[98px]"
          data-name="Dot 01"
        >
          <svg
            className="absolute block inset-0 size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 10 10"
          >
            <circle
              cx="5"
              cy="5"
              fill="var(--fill-0, #4F39F6)"
              id="Dot 01"
              r="5"
            />
          </svg>
        </div>
        <Card02ClubTeam />
        <div
          className="absolute left-[301px] size-[10px] top-[185px]"
          data-name="Dot 02"
        >
          <svg
            className="absolute block inset-0 size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 10 10"
          >
            <circle
              cx="5"
              cy="5"
              fill="var(--fill-0, #E05A3A)"
              id="Dot 02"
              r="5"
            />
          </svg>
        </div>
        <Card03Community />
        <div
          className="absolute left-[351px] size-[10px] top-[272px]"
          data-name="Dot 03"
        >
          <svg
            className="absolute block inset-0 size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 10 10"
          >
            <circle
              cx="5"
              cy="5"
              fill="var(--fill-0, #2AACAA)"
              id="Dot 03"
              r="5"
            />
          </svg>
        </div>
        <Card04Sponsor />
        <div
          className="absolute left-[451px] size-[10px] top-[98px]"
          data-name="Dot 04"
        >
          <svg
            className="absolute block inset-0 size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 10 10"
          >
            <circle
              cx="5"
              cy="5"
              fill="var(--fill-0, #C8950A)"
              id="Dot 04"
              r="5"
            />
          </svg>
        </div>
        <Card05Organisation />
        <div
          className="absolute left-[501px] size-[10px] top-[185px]"
          data-name="Dot 05"
        >
          <svg
            className="absolute block inset-0 size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 10 10"
          >
            <circle
              cx="5"
              cy="5"
              fill="var(--fill-0, #5DAA4A)"
              id="Dot 05"
              r="5"
            />
          </svg>
        </div>
        <Card06SportsPro />
        <div
          className="absolute left-[451px] size-[10px] top-[272px]"
          data-name="Dot 06"
        >
          <svg
            className="absolute block inset-0 size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 10 10"
          >
            <circle
              cx="5"
              cy="5"
              fill="var(--fill-0, #2563EB)"
              id="Dot 06"
              r="5"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

function Paragraph14() {
  return (
    <div className="relative shrink-0 w-[848px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[14px] items-start pt-[10px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[29.25px] min-w-full not-italic relative shrink-0 text-[#101828] text-[18px] tracking-[-0.4395px] w-[min-content]">
          Pektus brings athletes, clubs, sponsors, organisations, professionals
          and supporters together through transparent, impact-driven
          sponsorship.
        </p>
        <HubAndSpokeDiagram />
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[24px] not-italic relative shrink-0 text-[#4f39f6] text-[16px] text-center tracking-[-0.3125px] whitespace-nowrap">
          See how we create impact for all →
        </p>
      </div>
    </div>
  )
}

function Container20() {
  return (
    <div
      className="content-stretch flex flex-col gap-[5px] items-start max-w-[896px] px-[24px] relative shrink-0 w-[896px]"
      data-name="Container"
    >
      <Paragraph13 />
      <Heading1 />
      <Paragraph14 />
    </div>
  )
}

function ContainerMargin4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container20 />
      </div>
    </div>
  )
}

function Section() {
  return (
    <div className="bg-[#f5f8ff] relative shrink-0 w-full" data-name="Section">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[80px] relative size-full">
        <ContainerMargin4 />
      </div>
    </div>
  )
}

function Heading2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 2">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-center not-italic relative size-full text-center whitespace-nowrap">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#7c3aed] text-[14px] tracking-[2px]">
          GET INVOLVED
        </p>
        <p className="font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[48px] relative shrink-0 text-[#101828] text-[48px] tracking-[0.3516px]">
          Find your place in Pektus.
        </p>
      </div>
    </div>
  )
}

function Paragraph15() {
  return (
    <div
      className="content-stretch flex flex-col items-center max-w-[768px] relative shrink-0 w-[768px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28px] not-italic relative shrink-0 text-[#7c3aed] text-[20px] text-center tracking-[-0.4492px] w-full">{`Whether you're chasing your sporting dreams, supporting athletes or investing in community impact, there's a role for you in building a fairer future for sport.`}</p>
    </div>
  )
}

function ParagraphMargin2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[16px] relative size-full">
        <Paragraph15 />
      </div>
    </div>
  )
}

function Container22() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Heading2 />
        <ParagraphMargin2 />
      </div>
    </div>
  )
}

function ImageAthletes() {
  return (
    <div
      className="h-[208px] relative shrink-0 w-full"
      data-name="Image (Athletes)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageAthletes}
      />
    </div>
  )
}

function Container26() {
  return (
    <div
      className="absolute bg-gradient-to-t from-[rgba(79,57,246,0.65)] h-[208px] left-0 to-[rgba(0,0,0,0)] top-0 w-[360.664px]"
      data-name="Container"
    />
  )
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="icon">
          <path
            d={svgPaths.p8b16d00}
            fill="var(--fill-0, #4F39F6)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  )
}

function Container27() {
  return (
    <div
      className="absolute bg-white drop-shadow-[0px_2px_3px_rgba(0,0,0,0.15)] left-[20px] rounded-[20px] size-[40px] top-[152px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon4 />
      </div>
    </div>
  )
}

function Container25() {
  return (
    <div className="h-[208px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <ImageAthletes />
        <Container26 />
        <Container27 />
      </div>
    </div>
  )
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start not-italic pb-[12px] relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#4f39f6] text-[20px] tracking-[-0.4492px] whitespace-nowrap">
          Athletes
        </p>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#475467] text-[14px] w-[min-content]">
          Turn your potential into opportunity.
        </p>
      </div>
    </div>
  )
}

function ParagraphMargin3() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Paragraph:margin"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[20px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] not-italic relative shrink-0 text-[#6a7282] text-[14px] tracking-[-0.1504px] w-[305px]">
          Create your athlete profile and connect with organisations that invest
          in talent, purpose and community impact.
        </p>
      </div>
    </div>
  )
}

function Button6() {
  return (
    <button
      className="bg-[#4f39f6] cursor-pointer relative rounded-[16777200px] shrink-0 w-full"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-end py-[12px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Join the Pilot →
        </p>
      </div>
    </button>
  )
}

function Container28() {
  return (
    <div className="h-[252px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[28px] relative size-full">
        <Heading3 />
        <ParagraphMargin3 />
        <Button6 />
      </div>
    </div>
  )
}

function Container24() {
  return (
    <div
      className="bg-white justify-self-stretch relative rounded-[24px] self-stretch shrink-0"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container25 />
        <Container28 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
      />
    </div>
  )
}

function ImageClubsAndTeams() {
  return (
    <div
      className="h-[208px] relative shrink-0 w-full"
      data-name="Image (Clubs and teams)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageClubsAndTeams}
      />
    </div>
  )
}

function Container31() {
  return (
    <div
      className="absolute bg-gradient-to-t from-[rgba(224,90,58,0.65)] h-[208px] left-0 to-[rgba(0,0,0,0)] top-0 w-[360.664px]"
      data-name="Container"
    />
  )
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="icon">
          <path
            d={svgPaths.pd0a8300}
            fill="var(--fill-0, #E05A3A)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  )
}

function Container32() {
  return (
    <div
      className="absolute bg-white drop-shadow-[0px_2px_3px_rgba(0,0,0,0.15)] left-[20px] rounded-[20px] size-[40px] top-[152px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon5 />
      </div>
    </div>
  )
}

function Container30() {
  return (
    <div className="h-[208px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <ImageClubsAndTeams />
        <Container31 />
        <Container32 />
      </div>
    </div>
  )
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start not-italic pb-[12px] relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#e05a3a] text-[20px] tracking-[-0.4492px] whitespace-nowrap">
          Clubs / Teams
        </p>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#475467] text-[14px] w-[min-content]">
          Help more athletes stay in sport.
        </p>
      </div>
    </div>
  )
}

function ParagraphMargin4() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Paragraph:margin"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[20px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] not-italic relative shrink-0 text-[#6a7282] text-[14px] tracking-[-0.1504px] w-[305px]">
          Partner with Pektus to unlock funding opportunities, showcase your
          impact and support the next generation of athletes.
        </p>
      </div>
    </div>
  )
}

function Button7() {
  return (
    <button
      className="bg-[#e05a3a] cursor-pointer relative rounded-[16777200px] shrink-0 w-full"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-end py-[12px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Partner with Pektus →
        </p>
      </div>
    </button>
  )
}

function Container33() {
  return (
    <div className="h-[252px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[28px] relative size-full">
        <Heading4 />
        <ParagraphMargin4 />
        <Button7 />
      </div>
    </div>
  )
}

function Container29() {
  return (
    <div
      className="bg-white justify-self-stretch relative rounded-[24px] self-stretch shrink-0"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container30 />
        <Container33 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
      />
    </div>
  )
}

function ImageSponsorImpact() {
  return (
    <div
      className="h-[208px] relative shrink-0 w-full"
      data-name="Image (Sponsor impact)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageSponsorImpact}
      />
    </div>
  )
}

function Container36() {
  return (
    <div
      className="absolute bg-gradient-to-t from-[rgba(200,149,10,0.65)] h-[208px] left-0 to-[rgba(0,0,0,0)] top-0 w-[360.664px]"
      data-name="Container"
    />
  )
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="icon">
          <path
            d={svgPaths.p20a89300}
            fill="var(--fill-0, #C8950A)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  )
}

function Container37() {
  return (
    <div
      className="absolute bg-white drop-shadow-[0px_2px_3px_rgba(0,0,0,0.15)] left-[20px] rounded-[20px] size-[40px] top-[152px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon6 />
      </div>
    </div>
  )
}

function Container35() {
  return (
    <div className="h-[208px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <ImageSponsorImpact />
        <Container36 />
        <Container37 />
      </div>
    </div>
  )
}

function Heading5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start not-italic pb-[12px] relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#c8950a] text-[20px] tracking-[-0.4492px] whitespace-nowrap">
          Sponsor / Business
        </p>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#475467] text-[14px] w-[min-content]">
          Support talent. Measure real impact.
        </p>
      </div>
    </div>
  )
}

function ParagraphMargin5() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Paragraph:margin"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[20px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] not-italic relative shrink-0 text-[#6a7282] text-[14px] tracking-[-0.1504px] w-[305px]">
          Fund verified athlete needs while receiving transparent reporting
          aligned with your CSR, ESG and community goals.
        </p>
      </div>
    </div>
  )
}

function Button8() {
  return (
    <button
      className="bg-[#c8950a] cursor-pointer relative rounded-[16777200px] shrink-0 w-full"
      data-name="Button"
    >
      <div className="flex flex-col items-center justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center px-[52px] py-[12px] relative size-full">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
            Become a Founding Partner →
          </p>
        </div>
      </div>
    </button>
  )
}

function Container38() {
  return (
    <div className="h-[252px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[28px] relative size-full">
        <Heading5 />
        <ParagraphMargin5 />
        <Button8 />
      </div>
    </div>
  )
}

function Container34() {
  return (
    <div
      className="bg-white justify-self-stretch relative rounded-[24px] self-stretch shrink-0"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container35 />
        <Container38 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
      />
    </div>
  )
}

function ImageAthletes1() {
  return (
    <div
      className="h-[208px] relative shrink-0 w-full"
      data-name="Image (Athletes)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageAthletes1}
      />
    </div>
  )
}

function Container41() {
  return (
    <div
      className="absolute bg-gradient-to-t from-[rgba(93,170,74,0.65)] h-[208px] left-0 to-[rgba(0,0,0,0)] top-0 w-[360.664px]"
      data-name="Container"
    />
  )
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="icon">
          <path
            d={svgPaths.p7cc700}
            fill="var(--fill-0, #5DAA4A)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  )
}

function Container42() {
  return (
    <div
      className="absolute bg-white drop-shadow-[0px_2px_3px_rgba(0,0,0,0.15)] left-[20px] rounded-[20px] size-[40px] top-[152px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon7 />
      </div>
    </div>
  )
}

function Container40() {
  return (
    <div className="h-[208px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <ImageAthletes1 />
        <Container41 />
        <Container42 />
      </div>
    </div>
  )
}

function Heading6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start not-italic pb-[12px] relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#5daa4a] text-[20px] tracking-[-0.4492px] whitespace-nowrap">
          Organisation / Foundation
        </p>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#475467] text-[14px] w-[min-content]">
          Multiply the impact of your programmes.
        </p>
      </div>
    </div>
  )
}

function ParagraphMargin6() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Paragraph:margin"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[20px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] not-italic relative shrink-0 text-[#6a7282] text-[14px] tracking-[-0.1504px] w-[305px]">
          Collaborate on research, funding and community initiatives that create
          measurable opportunities through sport.
        </p>
      </div>
    </div>
  )
}

function Button9() {
  return (
    <button
      className="bg-[#5daa4a] cursor-pointer relative rounded-[16777200px] shrink-0 w-full"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[12px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Explore Partnership →
        </p>
      </div>
    </button>
  )
}

function Container43() {
  return (
    <div className="h-[252px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[28px] relative size-full">
        <Heading6 />
        <ParagraphMargin6 />
        <Button9 />
      </div>
    </div>
  )
}

function Container39() {
  return (
    <div
      className="bg-white justify-self-stretch relative rounded-[24px] self-stretch shrink-0"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container40 />
        <Container43 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
      />
    </div>
  )
}

function ImageAthletes2() {
  return (
    <div
      className="h-[208px] relative shrink-0 w-full"
      data-name="Image (Athletes)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageAthletes2}
      />
    </div>
  )
}

function Container46() {
  return (
    <div
      className="absolute bg-gradient-to-t from-[rgba(37,99,235,0.65)] h-[208px] left-0 to-[rgba(0,0,0,0)] top-0 w-[360.664px]"
      data-name="Container"
    />
  )
}

function Icon8() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="icon">
          <path
            d={svgPaths.p1e94e00}
            fill="var(--fill-0, #2563EB)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  )
}

function Container47() {
  return (
    <div
      className="absolute bg-white drop-shadow-[0px_2px_3px_rgba(0,0,0,0.15)] left-[20px] rounded-[20px] size-[40px] top-[152px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon8 />
      </div>
    </div>
  )
}

function Container45() {
  return (
    <div className="h-[208px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <ImageAthletes2 />
        <Container46 />
        <Container47 />
      </div>
    </div>
  )
}

function Heading7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start not-italic pb-[12px] relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#2563eb] text-[20px] tracking-[-0.4492px] whitespace-nowrap">
          Sports Professionals
        </p>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#475467] text-[14px] w-[min-content]">
          Help shape the next generation.
        </p>
      </div>
    </div>
  )
}

function ParagraphMargin7() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Paragraph:margin"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[20px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] not-italic relative shrink-0 text-[#6a7282] text-[14px] tracking-[-0.1504px] w-[305px]">
          Refer athletes, share your expertise and strengthen the sporting
          ecosystem through trusted collaboration.
        </p>
      </div>
    </div>
  )
}

function Button10() {
  return (
    <button
      className="bg-[#2563eb] cursor-pointer relative rounded-[16777200px] shrink-0 w-full"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[12px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Join the Network →
        </p>
      </div>
    </button>
  )
}

function Container48() {
  return (
    <div className="h-[252px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[28px] relative size-full">
        <Heading7 />
        <ParagraphMargin7 />
        <Button10 />
      </div>
    </div>
  )
}

function Container44() {
  return (
    <div
      className="bg-white justify-self-stretch relative rounded-[24px] self-stretch shrink-0"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container45 />
        <Container48 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
      />
    </div>
  )
}

function ImageAthletes3() {
  return (
    <div
      className="h-[208px] relative shrink-0 w-full"
      data-name="Image (Athletes)"
    >
      <img
        alt=""
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 max-w-none object-cover pointer-events-none size-full"
        src={imgImageAthletes3}
      />
    </div>
  )
}

function Container51() {
  return (
    <div
      className="absolute bg-gradient-to-t from-[rgba(42,172,170,0.65)] h-[208px] left-0 to-[rgba(0,0,0,0)] top-0 w-[360.664px]"
      data-name="Container"
    />
  )
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="icon">
          <path
            d={svgPaths.p3b82f280}
            fill="var(--fill-0, #2AACAA)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  )
}

function Container52() {
  return (
    <div
      className="absolute bg-white drop-shadow-[0px_2px_3px_rgba(0,0,0,0.15)] left-[20px] rounded-[20px] size-[40px] top-[152px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Icon9 />
      </div>
    </div>
  )
}

function Container50() {
  return (
    <div className="h-[208px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <ImageAthletes3 />
        <Container51 />
        <Container52 />
      </div>
    </div>
  )
}

function Heading8() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start not-italic pb-[12px] relative size-full">
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[28px] relative shrink-0 text-[#2aacaa] text-[20px] tracking-[-0.4492px] whitespace-nowrap">{`Community & Supporters`}</p>
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#475467] text-[14px] w-[min-content]">
          Every act of support changes a journey.
        </p>
      </div>
    </div>
  )
}

function ParagraphMargin8() {
  return (
    <div
      className="flex-[1_0_0] min-h-px relative w-full"
      data-name="Paragraph:margin"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[20px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[22.75px] not-italic relative shrink-0 text-[#6a7282] text-[14px] tracking-[-0.1504px] w-[305px]">{`Volunteer, mentor or champion talented athletes and help unlock opportunities where they're needed most.`}</p>
      </div>
    </div>
  )
}

function Button11() {
  return (
    <button
      className="bg-[#2aacaa] cursor-pointer relative rounded-[16777200px] shrink-0 w-full"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center py-[12px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-center text-white tracking-[-0.1504px] whitespace-nowrap">
          Join the Movement →
        </p>
      </div>
    </button>
  )
}

function Container53() {
  return (
    <div className="h-[252px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[28px] relative size-full">
        <Heading8 />
        <ParagraphMargin8 />
        <Button11 />
      </div>
    </div>
  )
}

function Container49() {
  return (
    <div
      className="bg-white justify-self-stretch relative rounded-[24px] self-stretch shrink-0"
      data-name="Container"
    >
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container50 />
        <Container53 />
      </div>
      <div
        aria-hidden
        className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]"
      />
    </div>
  )
}

function Container23() {
  return (
    <div
      className="gap-x-[32px] gap-y-[30px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] h-[954px] max-w-[1152px] relative shrink-0 w-[1152px]"
      data-name="Container"
    >
      <Container24 />
      <Container29 />
      <Container34 />
      <Container39 />
      <Container44 />
      <Container49 />
    </div>
  )
}

function ContainerMargin6() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[64px] relative size-full">
        <Container23 />
      </div>
    </div>
  )
}

function Container21() {
  return (
    <div
      className="content-stretch flex flex-col items-start max-w-[1280px] px-[24px] relative shrink-0 w-[1280px]"
      data-name="Container"
    >
      <Container22 />
      <ContainerMargin6 />
    </div>
  )
}

function ContainerMargin5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container21 />
      </div>
    </div>
  )
}

function HowPektusWorks() {
  return (
    <div
      className="bg-[#d6ebff] relative shrink-0 w-full"
      data-name="How Pektus Works"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start py-[96px] relative size-full">
        <ContainerMargin5 />
      </div>
    </div>
  )
}

function Header1() {
  return (
    <div className="relative shrink-0" data-name="Header">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col font-['Inter:Bold',sans-serif] font-bold gap-[12px] items-start not-italic overflow-clip relative rounded-[inherit] size-full whitespace-nowrap">
        <p className="leading-[normal] relative shrink-0 text-[#3d54f2] text-[12px] tracking-[1.8px]">
          HOW PEKTUS WORKS
        </p>
        <p className="leading-[1.15] relative shrink-0 text-[#121224] text-[44px]">
          A simple journey. A lasting impact.
        </p>
      </div>
    </div>
  )
}

function Component5() {
  return (
    <div
      className="bg-[#3d54f2] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]"
      data-name="6"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        6
      </p>
    </div>
  )
}

function Step6GenerateImpactReports() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[14px] h-[200px] items-start left-[1200px] pr-[16px] top-0 w-[224px]"
      data-name="Step 6 — Generate Impact Reports"
    >
      <Component5 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[#121224] text-[14px] w-[204px]">
        Generate Impact Reports
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.55] not-italic relative shrink-0 text-[#666685] text-[13px] w-[204px]">
        Sponsors receive transparent reports with real stories and data.
      </p>
    </div>
  )
}

function Component4() {
  return (
    <div
      className="bg-[#3d54f2] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]"
      data-name="5"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        5
      </p>
    </div>
  )
}

function Step5TrackProgressOutcomes() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[14px] h-[200px] items-start left-[960px] pr-[16px] top-0 w-[224px]"
      data-name="Step 5 — Track Progress & Outcomes"
    >
      <Component4 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[#121224] text-[14px] w-[204px]">{`Track Progress & Outcomes`}</p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.55] not-italic relative shrink-0 text-[#666685] text-[13px] w-[204px]">
        Athletes share updates. We track activities and measure impact.
      </p>
    </div>
  )
}

function Component3() {
  return (
    <div
      className="bg-[#3d54f2] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]"
      data-name="4"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        4
      </p>
    </div>
  )
}

function Step4SupportSpecificGoals() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[14px] h-[200px] items-start left-[720px] pr-[16px] top-0 w-[224px]"
      data-name="Step 4 — Support Specific Goals"
    >
      <Component3 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[#121224] text-[14px] w-[204px]">
        Support Specific Goals
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.55] not-italic relative shrink-0 text-[#666685] text-[13px] w-[204px]">
        Funding is directed to real needs, not general fundraising.
      </p>
    </div>
  )
}

function Component2() {
  return (
    <div
      className="bg-[#3d54f2] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]"
      data-name="3"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        3
      </p>
    </div>
  )
}

function Step3MatchThroughImpactAreas() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[14px] h-[200px] items-start left-[480px] pr-[16px] top-0 w-[224px]"
      data-name="Step 3 — Match Through Impact Areas"
    >
      <Component2 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[#121224] text-[14px] w-[204px]">
        Match Through Impact Areas
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.55] not-italic relative shrink-0 text-[#666685] text-[13px] w-[204px]">
        Sponsors are matched based on shared values and impact priorities.
      </p>
    </div>
  )
}

function Component1() {
  return (
    <div
      className="bg-[#3d54f2] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]"
      data-name="2"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        2
      </p>
    </div>
  )
}

function Step2VerifyNeedsActivities() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[14px] h-[200px] items-start left-[240px] pr-[16px] top-0 w-[224px]"
      data-name="Step 2 — Verify Needs & Activities"
    >
      <Component1 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[#121224] text-[14px] w-[204px]">{`Verify Needs & Activities`}</p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.55] not-italic relative shrink-0 text-[#666685] text-[13px] w-[204px]">{`We verify eligibility and ensure support goes where it's needed most.`}</p>
    </div>
  )
}

function Component() {
  return (
    <div
      className="bg-[#3d54f2] content-stretch flex items-center justify-center overflow-clip relative rounded-[20px] shrink-0 size-[40px]"
      data-name="1"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        1
      </p>
    </div>
  )
}

function Step1CreateProfile() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[14px] h-[200px] items-start left-0 pr-[16px] top-0 w-[224px]"
      data-name="Step 1 — Create Profile"
    >
      <Component />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[#121224] text-[14px] w-[204px]">
        Create an Impact Profile
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.55] not-italic relative shrink-0 text-[#666685] text-[13px] w-[204px]">
        Athletes and clubs share their story, needs, values and goals.
      </p>
    </div>
  )
}

function Steps() {
  return (
    <div className="h-[200px] relative shrink-0 w-[1440px]" data-name="Steps">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div
          className="absolute border-2 border-[#99adf7] border-dashed h-px left-[20px] top-[19px] w-[1200px]"
          data-name="Connector"
        />
        <Step6GenerateImpactReports />
        <Step5TrackProgressOutcomes />
        <Step4SupportSpecificGoals />
        <Step3MatchThroughImpactAreas />
        <Step2VerifyNeedsActivities />
        <Step1CreateProfile />
      </div>
    </div>
  )
}

function Component2ColumnSection() {
  return (
    <div
      className="bg-[#f8fafc] relative shrink-0 w-full"
      data-name="2 column section"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[52px] items-start px-[120px] py-[80px] relative size-full">
        <Header1 />
        <Steps />
      </div>
    </div>
  )
}

function Header2() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[16px] items-center not-italic overflow-clip relative shrink-0 text-center"
      data-name="Header"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#f5c518] text-[11px] tracking-[2px] whitespace-nowrap">
        HOW WE MEASURE IMPACT
      </p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[0] relative shrink-0 text-[52px] text-white whitespace-nowrap">
        <span className="leading-[1.15]">{`Measure what `}</span>
        <span className="font-['Inter:Bold_Italic',sans-serif] italic leading-[1.15] text-[#facc33]">
          matters
        </span>
        <span className="leading-[1.15]">{`. Reward real `}</span>
        <span className="font-['Inter:Bold_Italic',sans-serif] italic leading-[1.15] text-[#facc33]">
          impact
        </span>
        <span className="leading-[1.15]">.</span>
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.65] relative shrink-0 text-[#b8b8db] text-[16px] w-[1196px]">
        The Pektus Impact Framework transforms sponsorship into measurable
        social value. Every partnership is aligned with clearly defined impact
        outcomes and supported by transparent evidence, helping organisations
        make smarter investment decisions while advancing the UN Sustainable
        Development Goals.
      </p>
    </div>
  )
}

function Icon10() {
  return (
    <div
      className="bg-[rgba(250,115,46,0.2)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]"
      data-name="Icon"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#fa732e] text-[18px] whitespace-nowrap">
        🏃
      </p>
    </div>
  )
}

function AreaYouthDevelopment() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.05)] justify-self-stretch relative rounded-[12px] self-stretch shrink-0"
      data-name="Area: Youth Development"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] py-[20px] relative size-full">
          <Icon10 />
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
            Youth Development
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#b8b8db] text-[11px] whitespace-nowrap">
            Empowering young people to grow, lead and thrive.
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
    </div>
  )
}

function Icon11() {
  return (
    <div
      className="bg-[rgba(250,64,140,0.2)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]"
      data-name="Icon"
    >
      <p className="[word-break:break-word] font-['Inter:Regular','Noto_Sans_Symbols:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#fa408c] text-[18px] whitespace-nowrap">
        ♀
      </p>
    </div>
  )
}

function AreaWomenGirlsInSport() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.05)] justify-self-stretch relative rounded-[12px] self-stretch shrink-0"
      data-name="Area: Women & Girls in Sport"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] py-[20px] relative size-full">
          <Icon11 />
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">{`Women & Girls in Sport`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#b8b8db] text-[11px] w-[274px]">
            Opening doors and creating pathways for women and girls in sport.
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
    </div>
  )
}

function Icon12() {
  return (
    <div
      className="bg-[rgba(64,166,250,0.2)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]"
      data-name="Icon"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#40a6fa] text-[18px] whitespace-nowrap">
        ⚽
      </p>
    </div>
  )
}

function AreaGrassrootsSport() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.05)] justify-self-stretch relative rounded-[12px] self-stretch shrink-0"
      data-name="Area: Grassroots Sport"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] py-[20px] relative size-full">
          <Icon12 />
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
            Grassroots Sport
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#b8b8db] text-[11px] whitespace-nowrap">
            Strengthening local sport and building communities.
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
    </div>
  )
}

function Icon13() {
  return (
    <div
      className="bg-[rgba(51,199,140,0.2)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]"
      data-name="Icon"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#33c78c] text-[18px] whitespace-nowrap">
        ❤
      </p>
    </div>
  )
}

function AreaHealthWellbeing() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.05)] justify-self-stretch relative rounded-[12px] self-stretch shrink-0"
      data-name="Area: Health & Wellbeing"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] py-[20px] relative size-full">
          <Icon13 />
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">{`Health & Wellbeing`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#b8b8db] text-[11px] whitespace-nowrap">
            Supporting physical and mental health through sport.
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
    </div>
  )
}

function Icon14() {
  return (
    <div
      className="bg-[rgba(250,191,26,0.2)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]"
      data-name="Icon"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#fabf1a] text-[18px] whitespace-nowrap">
        ⚖
      </p>
    </div>
  )
}

function AreaEquityInclusion() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.05)] justify-self-stretch relative rounded-[12px] self-stretch shrink-0"
      data-name="Area: Equity & Inclusion"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] py-[20px] relative size-full">
          <Icon14 />
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">{`Equity & Inclusion`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#b8b8db] text-[11px] whitespace-nowrap">
            Ensuring access and celebrating diversity.
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
    </div>
  )
}

function Icon15() {
  return (
    <div
      className="bg-[rgba(140,89,250,0.2)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]"
      data-name="Icon"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#8c59fa] text-[18px] whitespace-nowrap">
        🏘
      </p>
    </div>
  )
}

function AreaCommunityInclusion() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.05)] justify-self-stretch relative rounded-[12px] self-stretch shrink-0"
      data-name="Area: Community Inclusion"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] py-[20px] relative size-full">
          <Icon15 />
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
            Community Inclusion
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#b8b8db] text-[11px] whitespace-nowrap">
            Bringing communities together through shared sport.
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
    </div>
  )
}

function Icon16() {
  return (
    <div
      className="bg-[rgba(51,209,102,0.2)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]"
      data-name="Icon"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#33d166] text-[18px] whitespace-nowrap">
        🌱
      </p>
    </div>
  )
}

function AreaEnvironmentalSustainability() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.05)] justify-self-stretch relative rounded-[12px] self-stretch shrink-0"
      data-name="Area: Environmental Sustainability"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] py-[20px] relative size-full">
          <Icon16 />
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
            Environmental Sustainability
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#b8b8db] text-[11px] whitespace-nowrap">
            Protecting our planet through sustainable practices.
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
    </div>
  )
}

function Icon17() {
  return (
    <div
      className="bg-[rgba(26,153,250,0.2)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]"
      data-name="Icon"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#1a99fa] text-[18px] whitespace-nowrap">
        💼
      </p>
    </div>
  )
}

function AreaSkillsEmployability() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.05)] justify-self-stretch relative rounded-[12px] self-stretch shrink-0"
      data-name="Area: Skills & Employability"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] py-[20px] relative size-full">
          <Icon17 />
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">{`Skills & Employability`}</p>
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#b8b8db] text-[11px] whitespace-nowrap">
            Developing skills today for better opportunities.
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
    </div>
  )
}

function Frame22() {
  return (
    <div
      className="bg-[rgba(217,64,191,0.2)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[40px]"
      data-name="Frame"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#d940bf] text-[18px] whitespace-nowrap">
        🚀
      </p>
    </div>
  )
}

function AreaSocialMobility() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.05)] justify-self-stretch relative rounded-[12px] self-stretch shrink-0"
      data-name="Area: Social Mobility"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[10px] items-start px-[16px] py-[20px] relative size-full">
          <Frame22 />
          <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[1.4] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
            Social Mobility
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.5] not-italic relative shrink-0 text-[#b8b8db] text-[11px] w-[274px]">
            Breaking down barriers to create equal pathways in sport for all.
          </p>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px]"
      />
    </div>
  )
}

function Cards() {
  return (
    <div
      className="gap-x-[12px] gap-y-[12px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] h-[460px] relative shrink-0 w-[941px]"
      data-name="Cards"
    >
      <AreaYouthDevelopment />
      <AreaWomenGirlsInSport />
      <AreaGrassrootsSport />
      <AreaHealthWellbeing />
      <AreaEquityInclusion />
      <AreaCommunityInclusion />
      <AreaEnvironmentalSustainability />
      <AreaSkillsEmployability />
      <AreaSocialMobility />
    </div>
  )
}

function ImpactAreas() {
  return (
    <div
      className="content-stretch flex flex-col gap-[24px] items-center overflow-clip relative shrink-0 w-[1440px]"
      data-name="Impact Areas"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium h-[10px] leading-[normal] not-italic relative shrink-0 text-[#8ca6ff] text-[11px] text-center tracking-[2px] w-[1440px]">
        OUR 9 IMPACT AREAS
      </p>
      <Cards />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#b8b8db] text-[13px] text-center w-[820px]">
        <span className="leading-[1.65]">{`Every athlete selects up to `}</span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[1.65] text-white">
          three Impact Areas
        </span>
        <span className="leading-[1.65]">
          , allowing sponsors to support initiatives aligned with their CSR
          priorities while maintaining consistent impact reporting across the
          platform.
        </span>
      </p>
    </div>
  )
}

function SdgSection() {
  return (
    <div
      className="content-stretch flex flex-col gap-[20px] items-center overflow-clip relative shrink-0 w-[1440px]"
      data-name="SDG Section"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium h-[10px] leading-[normal] not-italic relative shrink-0 text-[#8ca6ff] text-[11px] text-center tracking-[1.5px] w-[1440px]">
        MAPPED TO THE UN SUSTAINABLE DEVELOPMENT GOALS
      </p>
      <div
        className="h-[106px] relative shrink-0 w-[852px]"
        data-name="image 8"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={imgImage8}
        />
      </div>
    </div>
  )
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-col gap-[36px] items-center justify-center relative shrink-0">
      <Header2 />
      <ImpactAreas />
      <SdgSection />
    </div>
  )
}

function HowWeMeasure() {
  return (
    <div
      className="bg-gradient-to-b from-[#713cb1] relative shrink-0 to-[#2b1259] via-[#2b1259] via-[38.462%] w-full"
      data-name="HOW WE MEASURE"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center overflow-clip py-[80px] relative rounded-[inherit] size-full">
        <Frame21 />
      </div>
    </div>
  )
}

function Header3() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-center not-italic overflow-clip relative shrink-0 text-center w-[1440px]"
      data-name="Header"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[#384feb] text-[14px] tracking-[1.5px] w-[1440px] whitespace-pre-wrap">{`RESEARCH-LED.  COMMUNITY-VALIDATED.  TECHNOLOGY-ENABLED.`}</p>
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.1] relative shrink-0 text-[#121224] text-[52px] w-[1440px]">
        Building the Future of Fair Sponsorship
      </p>
      <div className="font-['Inter:Regular',sans-serif] font-normal leading-[0] relative shrink-0 text-[#80809e] text-[16px] w-[900px]">
        <p className="leading-[1.6] mb-0">
          Every capability within Pektus begins with research, evolves through
          real-world pilots, and matures into technology
        </p>
        <p className="leading-[1.6]">
          that serves athletes, organisations, and communities.
        </p>
      </div>
    </div>
  )
}

function Research1() {
  return (
    <div
      className="bg-[rgba(61,84,242,0.18)] relative rounded-[100px] shrink-0"
      data-name="RESEARCH"
    >
      <div className="content-stretch flex items-start overflow-clip px-[16px] py-[7px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#3d54f2] text-[11px] tracking-[0.8px] whitespace-nowrap">
          RESEARCH
        </p>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(61,84,242,0.6)] border-solid inset-0 pointer-events-none rounded-[100px]"
      />
    </div>
  )
}

function Framework() {
  return (
    <div
      className="bg-[rgba(115,82,235,0.18)] relative rounded-[100px] shrink-0"
      data-name="FRAMEWORK"
    >
      <div className="content-stretch flex items-start overflow-clip px-[16px] py-[7px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#7352eb] text-[11px] tracking-[0.8px] whitespace-nowrap">
          FRAMEWORK
        </p>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(115,82,235,0.6)] border-solid inset-0 pointer-events-none rounded-[100px]"
      />
    </div>
  )
}

function Pilot() {
  return (
    <div
      className="bg-[rgba(51,199,140,0.18)] relative rounded-[100px] shrink-0"
      data-name="PILOT"
    >
      <div className="content-stretch flex items-start overflow-clip px-[16px] py-[7px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#33c78c] text-[11px] tracking-[0.8px] whitespace-nowrap">
          PILOT
        </p>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(51,199,140,0.6)] border-solid inset-0 pointer-events-none rounded-[100px]"
      />
    </div>
  )
}

function Technology() {
  return (
    <div
      className="bg-[rgba(26,153,250,0.18)] relative rounded-[100px] shrink-0"
      data-name="TECHNOLOGY"
    >
      <div className="content-stretch flex items-start overflow-clip px-[16px] py-[7px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#1a99fa] text-[11px] tracking-[0.8px] whitespace-nowrap">
          TECHNOLOGY
        </p>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(26,153,250,0.6)] border-solid inset-0 pointer-events-none rounded-[100px]"
      />
    </div>
  )
}

function Impact() {
  return (
    <div
      className="bg-[rgba(250,191,26,0.18)] relative rounded-[100px] shrink-0"
      data-name="IMPACT"
    >
      <div className="content-stretch flex items-start overflow-clip px-[16px] py-[7px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#fabf1a] text-[11px] tracking-[0.8px] whitespace-nowrap">
          IMPACT
        </p>
      </div>
      <div
        aria-hidden
        className="absolute border border-[rgba(250,191,26,0.6)] border-solid inset-0 pointer-events-none rounded-[100px]"
      />
    </div>
  )
}

function Pipeline() {
  return (
    <div
      className="content-stretch flex gap-[16px] h-[36px] items-center justify-center overflow-clip relative shrink-0 w-[1440px]"
      data-name="Pipeline"
    >
      <Research1 />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#8080b2] text-[14px] whitespace-nowrap">
        →
      </p>
      <Framework />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#8080b2] text-[14px] whitespace-nowrap">
        →
      </p>
      <Pilot />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#8080b2] text-[14px] whitespace-nowrap">
        →
      </p>
      <Technology />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#8080b2] text-[14px] whitespace-nowrap">
        →
      </p>
      <Impact />
    </div>
  )
}

function FileText() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="file-text">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 28 28"
      >
        <g id="file-text">
          <path
            d={svgPaths.p1a4e4ee0}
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

function DocIcon() {
  return (
    <div
      className="bg-[#5b5bd6] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[60px]"
      data-name="doc-icon"
    >
      <FileText />
    </div>
  )
}

function TopRow() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[normal] min-w-px not-italic relative"
      data-name="top-row"
    >
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold min-h-px relative text-[#111827] text-[22px] w-full">
        1. Established Foundations
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#7c7cf8] text-[14px] w-full">{`What we've researched and published`}</p>
    </div>
  )
}

function Header4() {
  return (
    <div
      className="content-stretch flex gap-[16px] items-center pb-[5px] relative shrink-0 w-full"
      data-name="header"
    >
      <DocIcon />
      <TopRow />
    </div>
  )
}

function Check() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="check">
          <path
            d={svgPaths.p26ce0680}
            id="Vector"
            stroke="var(--stroke-0, #8B5CF6)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Icon18() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex flex-col items-center justify-center relative rounded-[10px] shrink-0 size-[32px]"
      data-name="icon"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <Check />
    </div>
  )
}

function Content() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="content"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        From Field to Frameworks
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.45] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Applying innovation models to build a sustainable sports sponsorship
        ecosystem.
      </p>
    </div>
  )
}

function Item4() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <Icon18 />
      <Content />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] text-right w-[72px]">
        Oct 2025
      </p>
    </div>
  )
}

function Divider() {
  return (
    <div
      className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
      data-name="divider"
    />
  )
}

function Check1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="check">
          <path
            d={svgPaths.p26ce0680}
            id="Vector"
            stroke="var(--stroke-0, #8B5CF6)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Icon19() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex flex-col items-center justify-center relative rounded-[10px] shrink-0 size-[32px]"
      data-name="icon"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <Check1 />
    </div>
  )
}

function Content1() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="content"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        Opening the Gate
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.45] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        A comparative design analysis of onboarding in athlete-facing digital
        platforms.
      </p>
    </div>
  )
}

function Item5() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <Icon19 />
      <Content1 />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] text-right w-[72px]">
        Jan 2026
      </p>
    </div>
  )
}

function Divider1() {
  return (
    <div
      className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
      data-name="divider"
    />
  )
}

function Check2() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="check">
          <path
            d={svgPaths.p26ce0680}
            id="Vector"
            stroke="var(--stroke-0, #8B5CF6)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Icon20() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex flex-col items-center justify-center relative rounded-[10px] shrink-0 size-[32px]"
      data-name="icon"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <Check2 />
    </div>
  )
}

function Content2() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="content"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        Designing Fair Entry
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.45] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        The Open Entry Framework and a trust-first sponsorship pathway.
      </p>
    </div>
  )
}

function Item6() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <Icon20 />
      <Content2 />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] text-right w-[72px]">
        Feb 2026
      </p>
    </div>
  )
}

function Divider2() {
  return (
    <div
      className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
      data-name="divider"
    />
  )
}

function Check3() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="check">
          <path
            d={svgPaths.p26ce0680}
            id="Vector"
            stroke="var(--stroke-0, #8B5CF6)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Icon21() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex flex-col items-center justify-center relative rounded-[10px] shrink-0 size-[32px]"
      data-name="icon"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <Check3 />
    </div>
  )
}

function Content3() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="content"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        The Pektus Framework™
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.45] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        A standardised measurement framework for trust-based impact sponsorship.
      </p>
    </div>
  )
}

function Item7() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <Icon21 />
      <Content3 />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] text-right w-[72px]">
        Jul 2026
      </p>
    </div>
  )
}

function Divider3() {
  return (
    <div
      className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
      data-name="divider"
    />
  )
}

function Check4() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="check">
          <path
            d={svgPaths.p2469c80}
            id="Vector"
            stroke="var(--stroke-0, #8B5CF6)"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Icon22() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex flex-col items-center justify-center relative rounded-[10px] shrink-0 size-[32px]"
      data-name="icon"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <Check4 />
    </div>
  )
}

function Content4() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative"
      data-name="content"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[13px] w-full">
        <span className="leading-[1.45]">
          Publicly available research informing the future of sports
          sponsorship.
          <br aria-hidden />
        </span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[1.45]">
          View all publications →
        </span>
      </p>
    </div>
  )
}

function Item8() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <Icon22 />
      <Content4 />
    </div>
  )
}

function Items() {
  return (
    <div
      className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full"
      data-name="items"
    >
      <Item4 />
      <Divider />
      <Item5 />
      <Divider1 />
      <Item6 />
      <Divider2 />
      <Item7 />
      <Divider3 />
      <Item8 />
    </div>
  )
}

function Card1EstablishedFoundations() {
  return (
    <div
      className="justify-self-stretch relative rounded-[14px] self-start shrink-0"
      data-name="Card 1 - Established Foundations"
    >
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[16px] items-start pb-[24px] px-[24px] relative size-full">
          <Header4 />
          <Items />
        </div>
      </div>
    </div>
  )
}

function Activity() {
  return (
    <div className="relative shrink-0 size-[28px]" data-name="activity">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 28 28"
      >
        <g id="activity">
          <path
            d={svgPaths.p37bfc3a0}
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

function HeaderIcon() {
  return (
    <div
      className="bg-[#f76b15] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[60px]"
      data-name="header-icon"
    >
      <Activity />
    </div>
  )
}

function HeaderText() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative"
      data-name="header-text"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] relative shrink-0 text-[#111827] text-[22px] w-full">
        2. Research in Progress
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.4] relative shrink-0 text-[#f97316] text-[13px] w-full">
        What we are actively investigating
      </p>
    </div>
  )
}

function CardHeader1() {
  return (
    <div className="h-[60px] relative shrink-0 w-full" data-name="CardHeader">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[16px] items-center px-[24px] relative size-full">
          <HeaderIcon />
          <HeaderText />
        </div>
      </div>
    </div>
  )
}

function ItemText() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="item-text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        Athlete Impact Intelligence
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[40px] leading-[1.5] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Develop models to understand and quantify individual and collective
        impact.
      </p>
    </div>
  )
}

function Item9() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div
        className="bg-[#f59e0b] relative rounded-[3px] shrink-0 size-[6px]"
        data-name="indicator"
      />
      <ItemText />
    </div>
  )
}

function ItemText1() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="item-text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        Trust-Based Sponsorship Matching
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[40px] leading-[1.5] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Exploring algorithms that align values, objectives and community
        outcomes.
      </p>
    </div>
  )
}

function Item10() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div
        className="bg-[#f59e0b] relative rounded-[3px] shrink-0 size-[6px]"
        data-name="indicator"
      />
      <ItemText1 />
    </div>
  )
}

function ItemText2() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="item-text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        Impact Measurement Methodology
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[40px] leading-[1.5] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Creating robust, transparent and standardised metrics for social impact.
      </p>
    </div>
  )
}

function Item11() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div
        className="bg-[#f59e0b] relative rounded-[3px] shrink-0 size-[6px]"
        data-name="indicator"
      />
      <ItemText2 />
    </div>
  )
}

function ItemText3() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="item-text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        Digital Impact Profiles
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[40px] leading-[1.5] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Researching ethical ways for athletes to tell their stories and monetise
        their influence.
      </p>
    </div>
  )
}

function Item12() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div
        className="bg-[#f59e0b] relative rounded-[3px] shrink-0 size-[6px]"
        data-name="indicator"
      />
      <ItemText3 />
    </div>
  )
}

function ItemText4() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="item-text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">{`Ethical Verification & Safeguarding`}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[1.5] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Ensuring eligibility, transparency and responsible data practices.
      </p>
    </div>
  )
}

function Item13() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div
        className="bg-[#f59e0b] relative rounded-[3px] shrink-0 size-[6px]"
        data-name="indicator"
      />
      <ItemText4 />
    </div>
  )
}

function ItemText5() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="item-text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">{`CSR & ESG Alignment`}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[40px] leading-[1.5] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Mapping sponsorship outcomes to global sustainability frameworks and
        SDGs.
      </p>
    </div>
  )
}

function Item14() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div
        className="bg-[#f59e0b] relative rounded-[3px] shrink-0 size-[6px]"
        data-name="indicator"
      />
      <ItemText5 />
    </div>
  )
}

function Body1() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] items-start overflow-clip p-[24px] relative shrink-0 w-[470px]"
      data-name="Body"
    >
      <Item9 />
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
        data-name="divider"
      />
      <Item10 />
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
        data-name="divider"
      />
      <Item11 />
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
        data-name="divider"
      />
      <Item12 />
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
        data-name="divider"
      />
      <Item13 />
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
        data-name="divider"
      />
      <Item14 />
    </div>
  )
}

function Card2ResearchInProgress() {
  return (
    <div
      className="content-stretch flex flex-col items-start justify-self-stretch overflow-clip relative rounded-[14px] self-start shrink-0"
      data-name="Card 2 - Research in Progress"
    >
      <CardHeader1 />
      <Body1 />
    </div>
  )
}

function Users1() {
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
            d={svgPaths.p3417ab00}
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

function CollaborationIcon() {
  return (
    <div
      className="bg-[#16a34a] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[60px]"
      data-name="collaboration-icon"
    >
      <Users1 />
    </div>
  )
}

function HeaderText1() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[normal] min-w-px not-italic relative"
      data-name="header-text"
    >
      <p className="flex-[1_0_0] font-['Inter:Bold',sans-serif] font-bold min-h-px relative text-[#111827] text-[22px] w-full">{`3. Pilot & Collaboration`}</p>
      <p className="font-['Inter:Medium',sans-serif] font-medium relative shrink-0 text-[#22c55e] text-[14px] w-full">{`Help shape what's next`}</p>
    </div>
  )
}

function CardHeader2() {
  return (
    <div
      className="content-stretch flex gap-[16px] h-[60px] items-center overflow-clip px-[24px] relative shrink-0 w-[466px]"
      data-name="CardHeader"
    >
      <CollaborationIcon />
      <HeaderText1 />
    </div>
  )
}

function Text7() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        Leeds Impact Pilot
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.45] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        First-world pilot with 30 grassroots athletes across institutional and
        independent pathways.
      </p>
    </div>
  )
}

function Item15() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div className="relative shrink-0 size-[8px]" data-name="Ellipse">
        <svg
          className="absolute block inset-0 size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 8 8"
        >
          <circle
            cx="4"
            cy="4"
            fill="var(--fill-0, #0F766E)"
            id="Ellipse"
            r="4"
          />
        </svg>
      </div>
      <Text7 />
    </div>
  )
}

function Text8() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">{`Athlete & Coach Input`}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.45] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Interview and workshop feedback to design athlete-first solutions.
      </p>
    </div>
  )
}

function Item16() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div className="relative shrink-0 size-[8px]" data-name="Ellipse">
        <svg
          className="absolute block inset-0 size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 8 8"
        >
          <circle
            cx="4"
            cy="4"
            fill="var(--fill-0, #0F766E)"
            id="Ellipse"
            r="4"
          />
        </svg>
      </div>
      <Text8 />
    </div>
  )
}

function Text9() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">{`Club & University Partnerships`}</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.45] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Working with clubs and universities to validate the framework and test
        solutions.
      </p>
    </div>
  )
}

function Item17() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div className="relative shrink-0 size-[8px]" data-name="Ellipse">
        <svg
          className="absolute block inset-0 size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 8 8"
        >
          <circle
            cx="4"
            cy="4"
            fill="var(--fill-0, #0F766E)"
            id="Ellipse"
            r="4"
          />
        </svg>
      </div>
      <Text9 />
    </div>
  )
}

function Text10() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative"
      data-name="text"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[#111827] text-[14px] w-full">
        Business Pilot Partners
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.45] relative shrink-0 text-[#6b7280] text-[13px] w-full">
        Forward-thinking organisations helping shape the future of responsible
        sponsorship.
      </p>
    </div>
  )
}

function Item18() {
  return (
    <div
      className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full"
      data-name="item"
    >
      <div className="relative shrink-0 size-[8px]" data-name="Ellipse">
        <svg
          className="absolute block inset-0 size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 8 8"
        >
          <circle
            cx="4"
            cy="4"
            fill="var(--fill-0, #0F766E)"
            id="Ellipse"
            r="4"
          />
        </svg>
      </div>
      <Text10 />
    </div>
  )
}

function CollaborationList() {
  return (
    <div
      className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full"
      data-name="collaboration-list"
    >
      <Item15 />
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
        data-name="Rectangle"
      />
      <Item16 />
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
        data-name="Rectangle"
      />
      <Item17 />
      <div
        className="bg-[#e5e7eb] h-px relative shrink-0 w-full"
        data-name="Rectangle"
      />
      <Item18 />
    </div>
  )
}

function Handshake() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="handshake">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 22 22"
      >
        <g id="handshake">
          <path
            d={svgPaths.pe6b0f80}
            id="Vector"
            stroke="var(--stroke-0, #0F766E)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function IconWrap() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center relative shrink-0 size-[32px]"
      data-name="icon-wrap"
    >
      <Handshake />
    </div>
  )
}

function TextStack() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px not-italic relative"
      data-name="text-stack"
    >
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#111827] text-[13px] w-[min-content]">
        Your involvement today helps build a fairer, more transparent sports
        ecosystem for all.
      </p>
      <button className="block cursor-pointer font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[0] relative shrink-0 text-[#0f766e] text-[14px] text-left whitespace-nowrap">
        <p className="[text-underline-position:from-font] decoration-from-font decoration-solid leading-[normal] underline">
          Join the Leeds Pilot →
        </p>
      </button>
    </div>
  )
}

function CtaCard() {
  return (
    <div
      className="bg-[#f0fdfa] relative rounded-[10px] shrink-0 w-full"
      data-name="cta-card"
    >
      <div
        aria-hidden
        className="absolute border-2 border-[#0f766e] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[16px] relative size-full">
          <IconWrap />
          <TextStack />
        </div>
      </div>
    </div>
  )
}

function Body2() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] items-start overflow-clip p-[24px] relative shrink-0 w-[466px]"
      data-name="Body"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[1.6] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-full">
        We are testing, learning and co-creating with the community.
      </p>
      <CollaborationList />
      <CtaCard />
    </div>
  )
}

function Card3PilotCollaboration() {
  return (
    <div
      className="content-stretch flex flex-col gap-[16px] items-start justify-self-stretch overflow-clip relative rounded-[14px] self-start shrink-0"
      data-name="Card 3 - Pilot & Collaboration"
    >
      <CardHeader2 />
      <Body2 />
    </div>
  )
}

function Cards1() {
  return (
    <div
      className="gap-x-[20px] gap-y-[20px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[repeat(1,fit-content(100%))] overflow-clip relative shrink-0 w-[1440px]"
      data-name="Cards"
    >
      <Card1EstablishedFoundations />
      <Card2ResearchInProgress />
      <Card3PilotCollaboration />
    </div>
  )
}

function Magnify() {
  return (
    <div
      className="absolute left-[9px] size-[18px] top-[9px]"
      data-name="magnify"
    >
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="magnify">
          <path
            d={svgPaths.p23c24400}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
          <path
            d="M11.5 11.5L16.5 16.5"
            id="Vector_2"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Dot() {
  return (
    <div
      className="bg-[#3b52eb] relative rounded-[18px] shrink-0 size-[36px]"
      data-name="Dot"
    >
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Magnify />
      </div>
      <div
        aria-hidden
        className="absolute border-2 border-[rgba(140,166,255,0.55)] border-solid inset-[-2px] pointer-events-none rounded-[20px]"
      />
    </div>
  )
}

function StepFieldResearch() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[8px] h-[152px] items-center left-0 pt-[8px] px-[4px] top-0 w-[226px]"
      data-name="Step: Field Research"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium h-[14px] leading-[normal] not-italic relative shrink-0 text-[#a6bfff] text-[10px] text-center tracking-[0.5px] w-[180px]">
        Oct 2025 - Jan 2026
      </p>
      <Dot />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] not-italic relative shrink-0 text-[12px] text-center text-white w-[180px]">
        Field Research
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.48] not-italic relative shrink-0 text-[#8085ad] text-[10.5px] text-center w-[170px]">
        Exploring the barriers and opportunities in grassroots sports
        sponsorship.
      </p>
    </div>
  )
}

function Document() {
  return (
    <div
      className="absolute h-[18px] left-[10px] top-[9px] w-[16px]"
      data-name="document"
    >
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 18"
      >
        <g clipPath="url(#clip0_6262_906)" id="document">
          <path
            d={svgPaths.p1b3d7080}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeWidth="2"
          />
          <path
            d="M4 6.5H12"
            id="Vector_2"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
          <path
            d="M4 9.5H12"
            id="Vector_3"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
          <path
            d="M4 12.5H9"
            id="Vector_4"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_906">
            <rect fill="white" height="18" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function Dot1() {
  return (
    <div
      className="bg-[#6b45e0] relative rounded-[18px] shrink-0 size-[36px]"
      data-name="Dot"
    >
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Document />
      </div>
      <div
        aria-hidden
        className="absolute border-2 border-[rgba(178,153,255,0.55)] border-solid inset-[-2px] pointer-events-none rounded-[20px]"
      />
    </div>
  )
}

function StepFrameworkDevelopment() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[8px] h-[152px] items-center left-[226px] pt-[8px] px-[4px] top-0 w-[226px]"
      data-name="Step: Framework Development"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium h-[14px] leading-[normal] not-italic relative shrink-0 text-[#a6bfff] text-[10px] text-center tracking-[0.5px] w-[180px]">
        Jan - July 2026
      </p>
      <Dot1 />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] not-italic relative shrink-0 text-[12px] text-center text-white w-[180px]">
        Framework Development
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.48] not-italic relative shrink-0 text-[#8085ad] text-[10.5px] text-center w-[170px]">
        Establishing our research and the Pektus Framework™ for fair
        sponsorship.
      </p>
    </div>
  )
}

function People() {
  return (
    <div
      className="absolute h-[16px] left-[8px] top-[10px] w-[20px]"
      data-name="people"
    >
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 16"
      >
        <g clipPath="url(#clip0_6262_825)" id="people">
          <path
            d={svgPaths.p1c87e700}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeWidth="1.8"
          />
          <path
            d={svgPaths.p32e0dd00}
            id="Vector_2"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
          <path
            d={svgPaths.p11094980}
            id="Vector_3"
            stroke="var(--stroke-0, white)"
            strokeWidth="1.5"
          />
          <path
            d={svgPaths.p28a8eb80}
            id="Vector_4"
            stroke="var(--stroke-0, white)"
            strokeLinecap="round"
            strokeWidth="1.5"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_825">
            <rect fill="white" height="16" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function Dot2() {
  return (
    <div
      className="bg-[#17b899] relative rounded-[18px] shrink-0 size-[36px]"
      data-name="Dot"
    >
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <People />
      </div>
      <div
        aria-hidden
        className="absolute border-2 border-[rgba(102,229,199,0.55)] border-solid inset-[-2px] pointer-events-none rounded-[20px]"
      />
    </div>
  )
}

function StepStakeholderEngagement() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[8px] h-[152px] items-center left-[452px] pt-[8px] px-[4px] top-0 w-[226px]"
      data-name="Step: Stakeholder Engagement"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium h-[14px] leading-[normal] not-italic relative shrink-0 text-[#a6bfff] text-[10px] text-center tracking-[0.5px] w-[180px]">
        June 2026 - Present
      </p>
      <Dot2 />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] not-italic relative shrink-0 text-[12px] text-center text-white w-[180px]">
        Stakeholder Engagement
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.48] not-italic relative shrink-0 text-[#8085ad] text-[10.5px] text-center w-[170px]">
        Engaging athletes, clubs, universities, businesses and communities.
      </p>
    </div>
  )
}

function Lightning() {
  return (
    <div
      className="absolute h-[20px] left-[11px] top-[8px] w-[14px]"
      data-name="lightning"
    >
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 20"
      >
        <g id="lightning">
          <path
            d={svgPaths.p2810d200}
            fill="var(--fill-0, white)"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  )
}

function Dot3() {
  return (
    <div
      className="bg-[#f29e0d] relative rounded-[18px] shrink-0 size-[36px]"
      data-name="Dot"
    >
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Lightning />
      </div>
      <div
        aria-hidden
        className="absolute border-2 border-[rgba(255,209,102,0.55)] border-solid inset-[-2px] pointer-events-none rounded-[20px]"
      />
    </div>
  )
}

function StepImpactEngineResearch() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[8px] h-[152px] items-center left-[678px] pt-[8px] px-[4px] top-0 w-[226px]"
      data-name="Step: Impact Engine Research"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium h-[14px] leading-[normal] not-italic relative shrink-0 text-[#737899] text-[10px] text-center tracking-[0.5px] w-[180px]">
        2026 – 2027
      </p>
      <Dot3 />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] not-italic relative shrink-0 text-[12px] text-center text-white w-[180px]">
        Impact Engine Research
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.48] not-italic relative shrink-0 text-[#8085ad] text-[10.5px] text-center w-[170px]">
        Developing models, metrics and prototypes for the next phase.
      </p>
    </div>
  )
}

function Location() {
  return (
    <div
      className="absolute h-[20px] left-[11px] top-[8px] w-[14px]"
      data-name="location"
    >
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 20"
      >
        <g clipPath="url(#clip0_6262_872)" id="location">
          <path
            d={svgPaths.p3df48a00}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeWidth="1.8"
          />
          <path
            d={svgPaths.p24173080}
            fill="var(--fill-0, white)"
            id="Vector_2"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_872">
            <rect fill="white" height="20" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function Dot4() {
  return (
    <div
      className="bg-[#f55e21] relative rounded-[18px] shrink-0 size-[36px]"
      data-name="Dot"
    >
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Location />
      </div>
      <div
        aria-hidden
        className="absolute border-2 border-[rgba(255,166,115,0.55)] border-solid inset-[-2px] pointer-events-none rounded-[20px]"
      />
    </div>
  )
}

function StepLeedsImpactPilot() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[8px] h-[152px] items-center left-[904px] pt-[8px] px-[4px] top-0 w-[226px]"
      data-name="Step: Leeds Impact Pilot"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium h-[14px] leading-[normal] not-italic relative shrink-0 text-[#737899] text-[10px] text-center tracking-[0.5px] w-[180px]">
        August 2026 – 2027
      </p>
      <Dot4 />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] not-italic relative shrink-0 text-[12px] text-center text-white w-[180px]">
        Leeds Impact Pilot
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.48] not-italic relative shrink-0 text-[#8085ad] text-[10.5px] text-center w-[170px]">
        Testing solutions in real-world settings and learning with partners.
      </p>
    </div>
  )
}

function Rocket() {
  return (
    <div
      className="absolute h-[20px] left-[10px] top-[8px] w-[16px]"
      data-name="rocket"
    >
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 20"
      >
        <g clipPath="url(#clip0_6262_831)" id="rocket">
          <path
            d={svgPaths.p342f1380}
            id="Vector"
            stroke="var(--stroke-0, white)"
            strokeLinejoin="round"
            strokeWidth="1.8"
          />
          <path
            d="M11.5 10H4.5V14H11.5V10Z"
            id="Vector_2"
            stroke="var(--stroke-0, white)"
            strokeWidth="1.8"
          />
          <g id="Vector_3">
            <path d="M4.5 12L1.5 16Z" fill="var(--fill-0, black)" />
            <path
              d="M4.5 12L1.5 16"
              stroke="var(--stroke-0, white)"
              strokeLinecap="round"
              strokeWidth="1.5"
            />
          </g>
          <g id="Vector_4">
            <path d="M11.5 12L14.5 16Z" fill="var(--fill-0, black)" />
            <path
              d="M11.5 12L14.5 16"
              stroke="var(--stroke-0, white)"
              strokeLinecap="round"
              strokeWidth="1.5"
            />
          </g>
          <path
            d={svgPaths.p360ea900}
            fill="var(--fill-0, white)"
            id="Vector_5"
          />
        </g>
        <defs>
          <clipPath id="clip0_6262_831">
            <rect fill="white" height="20" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function Dot5() {
  return (
    <div
      className="bg-[#8c40f2] relative rounded-[18px] shrink-0 size-[36px]"
      data-name="Dot"
    >
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <Rocket />
      </div>
      <div
        aria-hidden
        className="absolute border-2 border-[rgba(191,140,255,0.55)] border-solid inset-[-2px] pointer-events-none rounded-[20px]"
      />
    </div>
  )
}

function StepPlatformLaunch() {
  return (
    <div
      className="absolute content-stretch flex flex-col gap-[8px] h-[152px] items-center left-[1130px] pt-[8px] px-[4px] top-0 w-[226px]"
      data-name="Step: Platform Launch"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium h-[14px] leading-[normal] not-italic relative shrink-0 text-[#737899] text-[10px] text-center tracking-[0.5px] w-[180px]">
        August 2027
      </p>
      <Dot5 />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] leading-[1.4] not-italic relative shrink-0 text-[12px] text-center text-white w-[180px]">
        Platform Launch
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal h-[14px] leading-[1.48] not-italic relative shrink-0 text-[#8085ad] text-[10.5px] text-center w-[170px]">
        Scaling technology and partnerships to maximise impact.
      </p>
    </div>
  )
}

function Timeline() {
  return (
    <div
      className="h-[152px] relative shrink-0 w-[1360px]"
      data-name="Timeline"
    >
      <div
        className="absolute bg-[#474d8c] h-[2px] left-[113px] top-[47px] w-[1134px]"
        data-name="Connector"
      />
      <StepFieldResearch />
      <StepFrameworkDevelopment />
      <StepStakeholderEngagement />
      <StepImpactEngineResearch />
      <StepLeedsImpactPilot />
      <StepPlatformLaunch />
    </div>
  )
}

function Footer() {
  return (
    <div
      className="content-stretch flex gap-[16px] items-center overflow-clip relative shrink-0"
      data-name="Footer"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[0] not-italic relative shrink-0 text-[14px] text-white whitespace-pre">
        <span className="leading-[normal] text-[#facc33]">★</span>
        <span className="leading-[normal]">{`  `}</span>
        <span className="font-['Inter:Bold',sans-serif] font-bold leading-[normal]">{`Research today. Real impact tomorrow.  `}</span>
        <span className="leading-[normal]">
          Together, we can unlock opportunity for every talented athlete.
        </span>
      </p>
      <div className="relative shrink-0 size-[4px]" data-name="Ellipse">
        <svg
          className="absolute block inset-0 size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 4 4"
        >
          <circle
            cx="2"
            cy="2"
            fill="var(--fill-0, #7373A6)"
            id="Ellipse"
            r="2"
          />
        </svg>
      </div>
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#8ca6ff] text-[14px] whitespace-nowrap">
        Learn more about the Pektus Framework™ →
      </p>
    </div>
  )
}

function JourneyTimeline() {
  return (
    <div
      className="bg-[#1a173d] content-stretch flex flex-col gap-[18px] h-[282px] items-center px-[40px] py-[28px] relative rounded-[14px] shrink-0 w-[1440px]"
      data-name="Journey Timeline"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#8ca6ff] text-[14px] text-center tracking-[2px] whitespace-nowrap">
        OUR JOURNEY SO FAR
      </p>
      <Timeline />
      <Footer />
    </div>
  )
}

function Research() {
  return (
    <div className="bg-[#f5f7fc] relative shrink-0 w-full" data-name="Research">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[40px] items-start px-[120px] py-[72px] relative size-full">
          <Header3 />
          <Pipeline />
          <Cards1 />
          <JourneyTimeline />
        </div>
      </div>
    </div>
  )
}

function Paragraph16() {
  return (
    <div className="relative shrink-0 w-[720px]" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#f5c518] text-[12px] text-center tracking-[1.2px] uppercase whitespace-nowrap">
          THE FUTURE OF SPONSORSHIP
        </p>
      </div>
    </div>
  )
}

function Heading9() {
  return (
    <div
      className="h-[136px] relative shrink-0 w-[720px]"
      data-name="Heading 2"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[16px] relative size-full">
        <div className="[word-break:break-word] font-['Inter:Extra_Bold',sans-serif] font-extrabold leading-[0] not-italic relative shrink-0 text-[48px] text-center text-white tracking-[-0.8484px] uppercase whitespace-nowrap">
          <p className="leading-[60px] mb-0">Talent is everywhere.</p>
          <p className="leading-[60px]">Opportunity should be too.</p>
        </div>
      </div>
    </div>
  )
}

function Paragraph17() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pt-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[28px] not-italic relative shrink-0 text-[18px] text-[rgba(255,255,255,0.6)] text-center tracking-[-0.4395px] w-full">{`Pektus is building a research-led model for transparent, measurable sponsorship—starting in Leeds and designed to scale. If you believe sport should reward potential as much as visibility, we'd love to build it with you.`}</p>
      </div>
    </div>
  )
}

function Icon23() {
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

function Button12() {
  return (
    <button
      className="bg-[#4f39f6] cursor-pointer drop-shadow-[0px_20px_12.5px_rgba(49,44,133,0.5),0px_8px_5px_rgba(49,44,133,0.5)] h-[60px] relative rounded-[16777200px] shrink-0 w-[236px]"
      data-name="Button"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center justify-center px-[32px] py-[16px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white tracking-[-0.3125px] whitespace-nowrap">
          Join the Pilot
        </p>
        <Icon23 />
      </div>
    </button>
  )
}

function Button13() {
  return (
    <div
      className="h-[60px] relative rounded-[16777200px] shrink-0"
      data-name="Button"
    >
      <div
        aria-hidden
        className="absolute border-2 border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[16777200px]"
      />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center px-[34px] py-[18px] relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[24px] not-italic relative shrink-0 text-[16px] text-center text-white tracking-[-0.3125px] whitespace-nowrap">
          Read our Research
        </p>
      </div>
    </div>
  )
}

function Container55() {
  return (
    <div className="relative shrink-0 w-[720px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[16px] items-start justify-center py-[21px] relative size-full">
        <Button12 />
        <Button13 />
      </div>
    </div>
  )
}

function Container54() {
  return (
    <div
      className="content-stretch flex flex-col items-center justify-center max-w-[768px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Paragraph16 />
      <Heading9 />
      <Paragraph17 />
      <Container55 />
      <p className="[word-break:break-word] font-['Inter:Italic',sans-serif] font-normal italic leading-[28px] min-w-full relative shrink-0 text-[18px] text-[rgba(255,255,255,0.6)] text-center tracking-[-0.4395px] w-[min-content]">
        Built with athletes • Guided by research • Measured through impact
      </p>
    </div>
  )
}

function SharedCta() {
  return (
    <div className="relative shrink-0 w-full" data-name="SharedCTA">
      <div
        aria-hidden
        className="absolute bg-clip-padding border-0 border-[transparent] border-solid inset-0 pointer-events-none"
      >
        <img
          alt=""
          className="absolute bg-clip-padding border-0 border-[transparent] border-solid max-w-none object-cover size-full"
          src={imgSharedCta}
        />
        <div className="absolute bg-clip-padding bg-gradient-to-r border-0 border-[transparent] border-solid from-[rgba(10,10,20,0.95)] inset-0 to-[rgba(10,10,20,0.95)] via-1/2 via-[rgba(30,26,77,0.9)]" />
      </div>
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[456px] py-[112px] relative size-full">
          <Container54 />
        </div>
      </div>
    </div>
  )
}

function MainContent() {
  return (
    <div
      className="bg-[#0a0a14] relative shrink-0 w-full"
      data-name="Main Content"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Hero />
        <TrustedRecognised />
        <Isp />
        <TheProblem />
        <OurSolution />
        <Section />
        <HowPektusWorks />
        <Component2ColumnSection />
        <HowWeMeasure />
        <Research />
        <SharedCta />
      </div>
    </div>
  )
}

function RootLayoutInner() {
  return (
    <div
      className="min-h-[963px] relative shrink-0 w-full"
      data-name="RootLayoutInner"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start min-h-[inherit] relative size-full">
        <MainContent />
      </div>
    </div>
  )
}

function Body() {
  return (
    <div className="relative shrink-0 w-[1680px]" data-name="Body">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <RootLayoutInner />
      </div>
    </div>
  )
}

function ImagePektus1() {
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

function Text11() {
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

function Container59() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[10px] items-center relative size-full">
        <ImagePektus1 />
        <Text11 />
      </div>
    </div>
  )
}

function Paragraph18() {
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

function Icon24() {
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

function Link1() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.1)] relative rounded-[10px] shrink-0"
      data-name="Link"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[8px] relative size-full">
        <Icon24 />
      </div>
    </div>
  )
}

function Icon25() {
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

function Link2() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.1)] relative rounded-[10px] shrink-0"
      data-name="Link"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start p-[8px] relative size-full">
        <Icon25 />
      </div>
    </div>
  )
}

function Container60() {
  return (
    <div className="h-[52px] relative shrink-0 w-[278px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-start pt-[20px] relative size-full">
        <Link1 />
        <Link2 />
      </div>
    </div>
  )
}

function Container58() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[162px] items-start left-0 top-0 w-[278px]"
      data-name="Container"
    >
      <Container59 />
      <Paragraph18 />
      <Container60 />
    </div>
  )
}

function Paragraph19() {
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

function Button14() {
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
        <Button14 />
      </div>
    </div>
  )
}

function Button15() {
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
      <Button15 />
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

function Button16() {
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
      <Button16 />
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

function Button17() {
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
      <Button17 />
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

function Container61() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[162px] items-start left-[318px] top-0 w-[278px]"
      data-name="Container"
    >
      <Paragraph19 />
      <List />
    </div>
  )
}

function Paragraph20() {
  return (
    <div className="relative shrink-0 w-full" data-name="Paragraph">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[16px] not-italic relative shrink-0 text-[#99a1af] text-[12px] tracking-[1.2px] uppercase whitespace-nowrap">{`Trust & Governance`}</p>
      </div>
    </div>
  )
}

function Button18() {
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
        <Button18 />
      </div>
    </div>
  )
}

function Button19() {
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
      <Button19 />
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

function Button20() {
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
      <Button20 />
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

function Container62() {
  return (
    <div
      className="absolute content-stretch flex flex-col h-[162px] items-start left-[636px] top-0 w-[278px]"
      data-name="Container"
    >
      <Paragraph20 />
      <List1 />
    </div>
  )
}

function Header5() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[6px] items-start leading-[16px] not-italic relative shrink-0 text-[12px] w-full"
      data-name="header"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#f5c518] tracking-[1.2px] uppercase whitespace-nowrap">
        Stay updated
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal min-w-full relative shrink-0 text-[rgba(255,255,255,0.7)] w-[min-content]">
        Get updates on our research, pilot and impact.
      </p>
    </div>
  )
}

function EmailInput() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.04)] h-[40px] relative rounded-[10px] shrink-0 w-full"
      data-name="email-input"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] relative size-full">
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-[18px] min-w-px not-italic relative text-[13px] text-[rgba(255,255,255,0.5)]">
            Enter your email
          </p>
        </div>
      </div>
    </div>
  )
}

function SubscribeButton() {
  return (
    <div
      className="bg-[#4f39f6] drop-shadow-[0px_10px_7.5px_rgba(49,44,133,0.3),0px_4px_3px_rgba(49,44,133,0.3)] h-[40px] relative rounded-[10px] shrink-0 w-full"
      data-name="subscribe-button"
    >
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[10px] relative size-full">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[20px] not-italic relative shrink-0 text-[14px] text-white tracking-[-0.15px] whitespace-nowrap">
            Subscribe
          </p>
        </div>
      </div>
    </div>
  )
}

function Form() {
  return (
    <div
      className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full"
      data-name="form"
    >
      <EmailInput />
      <SubscribeButton />
    </div>
  )
}

function Subscription() {
  return (
    <div
      className="absolute bg-[rgba(255,255,255,0.04)] content-stretch flex flex-col gap-[12px] h-[162px] items-start left-[920px] p-[16px] rounded-[12px] top-[0.5px] w-[312px]"
      data-name="Subscription"
    >
      <div
        aria-hidden
        className="absolute border border-[rgba(255,255,255,0.1)] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_10px_24px_0px_rgba(0,0,0,0.4)]"
      />
      <Header5 />
      <Form />
    </div>
  )
}

function Container57() {
  return (
    <div className="h-[162px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container58 />
        <Container61 />
        <Container62 />
        <Subscription />
      </div>
    </div>
  )
}

function Paragraph21() {
  return (
    <div
      className="flex-[1_0_0] h-full max-w-[672px] min-w-px relative"
      data-name="Paragraph"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[0] left-0 not-italic right-[-5px] text-[#6a7282] text-[0px] top-[2.5px] whitespace-nowrap">
          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[16px] text-[12px]">{`Pilot Disclaimer: `}</span>
          <span className="leading-[16px] text-[12px]">
            Pektus is currently in early-access pilot mode. Features,
            partnerships, and data are subject to change.
          </span>
        </p>
      </div>
    </div>
  )
}

function Paragraph22() {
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

function Container63() {
  return (
    <div
      className="content-stretch flex h-[68.5px] items-center justify-between pt-[25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <div
        aria-hidden
        className="absolute border-[rgba(255,255,255,0.1)] border-solid border-t inset-0 pointer-events-none"
      />
      <Paragraph21 />
      <Paragraph22 />
    </div>
  )
}

function ContainerMargin7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[40px] relative size-full">
        <Container63 />
      </div>
    </div>
  )
}

function Container56() {
  return (
    <div
      className="max-w-[1280px] relative shrink-0 w-[1280px]"
      data-name="Container"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start max-w-[inherit] px-[24px] py-[64px] relative size-full">
        <Container57 />
        <ContainerMargin7 />
      </div>
    </div>
  )
}

function Footer1() {
  return (
    <div
      className="bg-gradient-to-b from-[#0a0a14] h-[398.5px] relative shrink-0 to-[#030712] w-[1680px]"
      data-name="Footer"
    >
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <Container56 />
      </div>
    </div>
  )
}

export default function HomeRevamped() {
  return (
    <div
      className="content-stretch flex flex-col items-start p-px relative size-full"
      data-name="Home Revamped"
    >
      <div
        aria-hidden
        className="absolute border border-black border-solid inset-0 pointer-events-none"
      />
      <Body />
      <Footer1 />
    </div>
  )
}
