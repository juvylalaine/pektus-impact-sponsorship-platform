interface ValueFilterProps {
  availableValues?: string[]
  values?: string[]
  selectedValues: string[]
  onToggleValue: (value: string) => void
}

export function ValueFilter({
  values,
  availableValues,
  selectedValues,
  onToggleValue,
}: ValueFilterProps) {
  // Support both prop names for backwards compatibility
  const valuesList = availableValues || values || []

  const getImpactAreaColor = (area: string, isSelected: boolean) => {
    if (!isSelected) {
      return "bg-white/80 text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
    }

    return `${impactAreaClasses(area, "solid")} shadow-md`
  }

  return (
    <div className="flex items-start gap-6">
      <h3 className="font-semibold whitespace-nowrap pt-2 text-gray-700">
        Filter by Impact Area
      </h3>
      <div className="flex flex-wrap gap-2.5">
        {valuesList.map((value) => {
          const isSelected = selectedValues.includes(value)
          return (
            <button
              key={value}
              onClick={() => onToggleValue(value)}
              className={`px-4 py-2.5 rounded-full text-sm font-medium border-2 transition-all hover:scale-105 ${getImpactAreaColor(
                value,
                isSelected,
              )}`}
            >
              {value}
            </button>
          )
        })}
      </div>
    </div>
  )
}
import { impactAreaClasses } from "../utils/impactAreas"
