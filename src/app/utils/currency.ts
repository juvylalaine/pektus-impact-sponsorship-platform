// Multi-currency utility for Pektus global sponsorship platform
// All amounts are stored in the user's local currency with currency_code
// Conversions happen only for display based on viewer's preference

export interface Currency {
  code: string
  symbol: string
  name: string
  rateToGBP: number // How many units equal 1 GBP
  flag: string
}

// Exchange rates (as of example rates - in production, fetch from API)
export const CURRENCIES: Record<string, Currency> = {
  GBP: {
    code: "GBP",
    symbol: "£",
    name: "British Pound",
    rateToGBP: 1,
    flag: "🇬🇧",
  },
  USD: {
    code: "USD",
    symbol: "$",
    name: "US Dollar",
    rateToGBP: 1.27,
    flag: "🇺🇸",
  },
  EUR: { code: "EUR", symbol: "€", name: "Euro", rateToGBP: 1.17, flag: "🇪🇺" },
  PHP: {
    code: "PHP",
    symbol: "₱",
    name: "Philippine Peso",
    rateToGBP: 71.5,
    flag: "🇵🇭",
  },
  NGN: {
    code: "NGN",
    symbol: "₦",
    name: "Nigerian Naira",
    rateToGBP: 1950,
    flag: "🇳🇬",
  },
  KES: {
    code: "KES",
    symbol: "KSh",
    name: "Kenyan Shilling",
    rateToGBP: 162,
    flag: "🇰🇪",
  },
  INR: {
    code: "INR",
    symbol: "₹",
    name: "Indian Rupee",
    rateToGBP: 105,
    flag: "🇮🇳",
  },
  ZAR: {
    code: "ZAR",
    symbol: "R",
    name: "South African Rand",
    rateToGBP: 23.5,
    flag: "🇿🇦",
  },
  BRL: {
    code: "BRL",
    symbol: "R$",
    name: "Brazilian Real",
    rateToGBP: 6.35,
    flag: "🇧🇷",
  },
  MXN: {
    code: "MXN",
    symbol: "MX$",
    name: "Mexican Peso",
    rateToGBP: 21.8,
    flag: "🇲🇽",
  },
  CAD: {
    code: "CAD",
    symbol: "CA$",
    name: "Canadian Dollar",
    rateToGBP: 1.71,
    flag: "🇨🇦",
  },
  AUD: {
    code: "AUD",
    symbol: "A$",
    name: "Australian Dollar",
    rateToGBP: 1.93,
    flag: "🇦🇺",
  },
  JPY: {
    code: "JPY",
    symbol: "¥",
    name: "Japanese Yen",
    rateToGBP: 188,
    flag: "🇯🇵",
  },
  CNY: {
    code: "CNY",
    symbol: "¥",
    name: "Chinese Yuan",
    rateToGBP: 9.15,
    flag: "🇨🇳",
  },
}

export interface Country {
  name: string
  code: string
  currencyCode: string
  flag: string
}

// Country to currency mapping
export const COUNTRIES: Country[] = [
  { name: "United Kingdom", code: "GB", currencyCode: "GBP", flag: "🇬🇧" },
  { name: "United States", code: "US", currencyCode: "USD", flag: "🇺🇸" },
  { name: "Philippines", code: "PH", currencyCode: "PHP", flag: "🇵🇭" },
  { name: "Nigeria", code: "NG", currencyCode: "NGN", flag: "🇳🇬" },
  { name: "Kenya", code: "KE", currencyCode: "KES", flag: "🇰🇪" },
  { name: "India", code: "IN", currencyCode: "INR", flag: "🇮🇳" },
  { name: "South Africa", code: "ZA", currencyCode: "ZAR", flag: "🇿🇦" },
  { name: "Brazil", code: "BR", currencyCode: "BRL", flag: "🇧🇷" },
  { name: "Mexico", code: "MX", currencyCode: "MXN", flag: "🇲🇽" },
  { name: "Canada", code: "CA", currencyCode: "CAD", flag: "🇨🇦" },
  { name: "Australia", code: "AU", currencyCode: "AUD", flag: "🇦🇺" },
  { name: "Germany", code: "DE", currencyCode: "EUR", flag: "🇩🇪" },
  { name: "France", code: "FR", currencyCode: "EUR", flag: "🇫🇷" },
  { name: "Spain", code: "ES", currencyCode: "EUR", flag: "🇪🇸" },
  { name: "Italy", code: "IT", currencyCode: "EUR", flag: "🇮🇹" },
  { name: "Netherlands", code: "NL", currencyCode: "EUR", flag: "🇳🇱" },
  { name: "Japan", code: "JP", currencyCode: "JPY", flag: "🇯🇵" },
  { name: "China", code: "CN", currencyCode: "CNY", flag: "🇨🇳" },
].sort((a, b) => a.name.localeCompare(b.name))

/**
 * Convert GBP amount to target currency
 */
export function convertFromGBP(
  amountGBP: number,
  targetCurrency: string,
): number {
  const currency = CURRENCIES[targetCurrency]
  if (!currency) return amountGBP
  return Math.round(amountGBP * currency.rateToGBP)
}

/**
 * Convert any currency amount to GBP
 */
export function convertToGBP(amount: number, fromCurrency: string): number {
  const currency = CURRENCIES[fromCurrency]
  if (!currency) return amount
  return Math.round((amount / currency.rateToGBP) * 100) / 100 // Round to 2 decimals
}

/**
 * Format amount with currency symbol
 */
export function formatCurrency(
  amount: number,
  currencyCode: string,
  compact: boolean = false,
): string {
  const currency = CURRENCIES[currencyCode]
  if (!currency) return `${amount}`

  // For large amounts in certain currencies, use compact format
  if (compact && amount >= 1000) {
    if (amount >= 1000000) {
      return `${currency.symbol}${(amount / 1000000).toFixed(1)}M`
    }
    return `${currency.symbol}${(amount / 1000).toFixed(1)}K`
  }

  // Format with commas for thousands
  const formatted = amount.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })

  return `${currency.symbol}${formatted}`
}

/**
 * Format dual currency display (primary + secondary)
 * Used for sponsor view showing their currency + GBP
 */
export function formatDualCurrency(
  amountGBP: number,
  displayCurrency: string,
  options: {
    showApprox?: boolean
    compact?: boolean
  } = {},
): {
  primary: string
  secondary: string
  primaryRaw: number
  secondaryRaw: number
} {
  const { showApprox = true, compact = false } = options

  if (displayCurrency === "GBP") {
    return {
      primary: formatCurrency(amountGBP, "GBP", compact),
      secondary: "",
      primaryRaw: amountGBP,
      secondaryRaw: amountGBP,
    }
  }

  const convertedAmount = convertFromGBP(amountGBP, displayCurrency)
  const approxSymbol = showApprox ? "~" : ""

  return {
    primary: formatCurrency(convertedAmount, displayCurrency, compact),
    secondary: `${approxSymbol}£${amountGBP}`,
    primaryRaw: convertedAmount,
    secondaryRaw: amountGBP,
  }
}

/**
 * Get currency for a country
 */
export function getCurrencyForCountry(countryCode: string): Currency {
  const country = COUNTRIES.find(
    (c) => c.code === countryCode || c.name === countryCode,
  )
  if (!country) return CURRENCIES.GBP
  return CURRENCIES[country.currencyCode]
}

/**
 * Get currency code from country name
 */
export function getCurrencyCodeFromCountry(countryName: string): string {
  const country = COUNTRIES.find(
    (c) => c.name === countryName || c.code === countryName,
  )
  if (!country) return "GBP"
  return country.currencyCode
}

/**
 * Convert between any two currencies
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
): number {
  if (fromCurrency === toCurrency) return amount

  // Convert to GBP first, then to target currency
  const gbpAmount = convertToGBP(amount, fromCurrency)
  return convertFromGBP(gbpAmount, toCurrency)
}

/**
 * Format conversion helper text for forms
 * e.g., "~£70" when user enters amount in USD
 */
export function getConversionHelper(
  amount: number,
  fromCurrency: string,
): string {
  if (fromCurrency === "GBP" || !amount) return ""
  const gbpAmount = convertToGBP(amount, fromCurrency)
  return `~£${gbpAmount}`
}

/**
 * Detect sponsor's preferred currency (can be enhanced with geolocation)
 * For now, returns a simulated currency for demo purposes
 */
export function detectSponsorCurrency(): string {
  // In production, this could use:
  // - Browser geolocation API
  // - IP-based country detection
  // - User profile settings
  // For demo, we'll use localStorage or default to USD
  return localStorage.getItem("sponsorCurrency") || "USD"
}

/**
 * Set sponsor's preferred currency
 */
export function setSponsorCurrency(currencyCode: string): void {
  localStorage.setItem("sponsorCurrency", currencyCode)
}
