export const IMPACT_AREAS = [
  "Youth Development",
  "Women in Sport",
  "Grassroots Sport",
  "Community Health",
  "Mental Wellbeing",
  "Inclusion & Accessibility",
] as const

type ImpactAreaVariant = "light" | "dark" | "solid"

const IMPACT_AREA_STYLES: Record<string, Record<ImpactAreaVariant, string>> = {
  "Youth Development": {
    light: "border-blue-200 bg-blue-100 text-blue-700",
    dark: "border-blue-500/35 bg-blue-500/15 text-blue-300",
    solid: "border-blue-600 bg-blue-600 text-white",
  },
  "Women in Sport": {
    light: "border-purple-200 bg-purple-100 text-purple-700",
    dark: "border-purple-500/35 bg-purple-500/15 text-purple-300",
    solid: "border-purple-600 bg-purple-600 text-white",
  },
  "Grassroots Sport": {
    light: "border-emerald-200 bg-emerald-100 text-emerald-700",
    dark: "border-emerald-500/35 bg-emerald-500/15 text-emerald-300",
    solid: "border-emerald-600 bg-emerald-600 text-white",
  },
  "Community Health": {
    light: "border-teal-200 bg-teal-100 text-teal-700",
    dark: "border-teal-500/35 bg-teal-500/15 text-teal-300",
    solid: "border-teal-600 bg-teal-600 text-white",
  },
  "Mental Wellbeing": {
    light: "border-indigo-200 bg-indigo-100 text-indigo-700",
    dark: "border-indigo-500/35 bg-indigo-500/15 text-indigo-300",
    solid: "border-indigo-600 bg-indigo-600 text-white",
  },
  "Inclusion & Accessibility": {
    light: "border-orange-200 bg-orange-100 text-orange-700",
    dark: "border-orange-500/35 bg-orange-500/15 text-orange-300",
    solid: "border-orange-600 bg-orange-600 text-white",
  },
}

const FALLBACK_STYLES: Record<ImpactAreaVariant, string> = {
  light: "border-slate-200 bg-slate-100 text-slate-700",
  dark: "border-slate-500/35 bg-slate-500/15 text-slate-300",
  solid: "border-slate-700 bg-slate-700 text-white",
}

export function impactAreaClasses(
  area: string,
  variant: ImpactAreaVariant = "light",
) {
  return (IMPACT_AREA_STYLES[area] || FALLBACK_STYLES)[variant]
}

export const IMPACT_AREA_GRADIENTS: Record<string, string> = {
  "Youth Development": "from-blue-500 to-blue-700",
  "Women in Sport": "from-purple-500 to-purple-700",
  "Grassroots Sport": "from-emerald-500 to-emerald-700",
  "Community Health": "from-teal-500 to-teal-700",
  "Mental Wellbeing": "from-indigo-500 to-indigo-700",
  "Inclusion & Accessibility": "from-orange-500 to-orange-700",
}
