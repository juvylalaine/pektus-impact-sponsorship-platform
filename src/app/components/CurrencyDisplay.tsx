import { formatDualCurrency, CURRENCIES } from "../utils/currency"

interface CurrencyDisplayProps {
  amountGBP: number
  displayCurrency: string
  variant?: "primary" | "secondary" | "compact"
  showSecondary?: boolean
  className?: string
}

/**
 * Reusable component for displaying amounts in dual currencies
 * Primary currency is displayed prominently, with GBP shown as secondary if different
 */
export function CurrencyDisplay({
  amountGBP,
  displayCurrency,
  variant = "primary",
  showSecondary = true,
  className = "",
}: CurrencyDisplayProps) {
  const { primary, secondary } = formatDualCurrency(
    amountGBP,
    displayCurrency,
    {
      showApprox: true,
      compact: variant === "compact",
    },
  )

  if (variant === "compact") {
    return (
      <div className={`flex items-baseline gap-1 ${className}`}>
        <span className="font-bold">{primary}</span>
        {showSecondary && secondary && (
          <span className="text-xs text-gray-500">({secondary})</span>
        )}
      </div>
    )
  }

  if (variant === "secondary") {
    return (
      <div className={`flex flex-col ${className}`}>
        <span className="text-sm text-gray-600">{primary}</span>
        {showSecondary && secondary && (
          <span className="text-xs text-gray-400">{secondary}</span>
        )}
      </div>
    )
  }

  // Primary variant
  return (
    <div className={`flex flex-col ${className}`}>
      <span className="text-2xl font-bold">{primary}</span>
      {showSecondary && secondary && (
        <span className="text-sm text-gray-500">{secondary}</span>
      )}
    </div>
  )
}

interface CurrencyInputProps {
  value: string
  onChange: (value: string) => void
  currencyCode: string
  placeholder?: string
  className?: string
  showGBPConversion?: boolean
}

/**
 * Currency input with symbol and optional GBP conversion display
 */
export function CurrencyInput({
  value,
  onChange,
  currencyCode,
  placeholder = "Amount",
  className = "",
  showGBPConversion = true,
}: CurrencyInputProps) {
  const currency = CURRENCIES[currencyCode]
  const symbol = currency?.symbol || "£"

  return (
    <div className="flex flex-col gap-1">
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
          {symbol}
        </span>
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`pl-8 pr-3 py-2 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${className}`}
        />
      </div>
      {showGBPConversion && currencyCode !== "GBP" && value && (
        <span className="text-xs text-gray-500">
          ≈ £
          {Math.round((Number(value) / (currency?.rateToGBP || 1)) * 100) / 100}{" "}
          in GBP
        </span>
      )}
    </div>
  )
}
