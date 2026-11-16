import imgImagePektus from "./bdd44c8a8f8812e19c5ddb6bcb1f819a63d6ec3c.png"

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
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
        Join the Pilot
      </p>
    </div>
  )
}

function NavCta() {
  return (
    <div className="relative shrink-0" data-name="Nav CTA">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <CtaButton />
      </div>
    </div>
  )
}

export default function Header() {
  return (
    <div
      className="content-stretch flex items-center justify-center relative size-full"
      data-name="Header"
    >
      <Button />
      <ContainerAlign />
      <NavCta />
    </div>
  )
}
