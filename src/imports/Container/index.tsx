function Frame() {
  return (
    <div className="relative shrink-0">
      <div className="[word-break:break-word] bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex font-['Inter:Semi_Bold',sans-serif] font-semibold items-center leading-[18px] not-italic relative size-full text-[12px] whitespace-nowrap">
        <p className="relative shrink-0 text-[#0f172a]">Where are you based?</p>
        <p className="relative shrink-0 text-[#fb2c36]">*</p>
      </div>
    </div>
  )
}

function Checkbox() {
  return (
    <div
      className="bg-white relative rounded-[2px] shrink-0 size-[14px]"
      data-name="Checkbox"
    >
      <div
        aria-hidden
        className="absolute border border-[#999] border-solid inset-0 pointer-events-none rounded-[2px]"
      />
    </div>
  )
}

function LeedsCheckbox() {
  return (
    <div className="relative shrink-0" data-name="Leeds Checkbox">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[6px] items-center justify-center overflow-clip relative rounded-[inherit] size-full">
        <Checkbox />
        <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#0f172a] text-[12px] whitespace-nowrap">
          Leeds
        </p>
      </div>
    </div>
  )
}

function Label() {
  return (
    <div className="relative shrink-0 w-full" data-name="Label">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Frame />
        <LeedsCheckbox />
      </div>
    </div>
  )
}

function TextInput() {
  return (
    <div
      className="bg-[#f8fafc] h-[41.993px] relative rounded-[14px] shrink-0 w-[292.009px]"
      data-name="Text Input"
    >
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip px-[14.542px] py-[10.542px] relative rounded-[inherit] size-full">
        <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(10,10,10,0.5)] tracking-[-0.1504px] w-full">
          Enter your location
        </p>
      </div>
      <div
        aria-hidden
        className="absolute border-[#e2e8f0] border-[0.542px] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
    </div>
  )
}

function TextInputMargin() {
  return (
    <div className="relative shrink-0" data-name="Text Input:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pt-[8px] relative size-full">
        <TextInput />
      </div>
    </div>
  )
}

export default function Container() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-start relative size-full"
      data-name="Container"
    >
      <Label />
      <TextInputMargin />
    </div>
  )
}
