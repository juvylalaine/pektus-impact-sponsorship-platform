import { MapPin, Users, Clock, Star } from "lucide-react"
import { impactAreaClasses } from "../utils/impactAreas"

interface ResourceCardProps {
  resource: {
    id: string
    title: string
    description: string
    sponsorName: string
    sponsorType: string
    resourceTypes: string[]
    location: {
      city: string
      country: string
    }
    availability: string
    capacity: string
    impactAreas: string[]
    featured: boolean
  }
  onClick: () => void
}

export function ResourceCard({ resource, onClick }: ResourceCardProps) {
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer backdrop-blur-md bg-white/80 rounded-2xl border border-white/70 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden hover:scale-[1.02] flex flex-col h-full"
    >
      <div className="p-6 flex flex-col flex-1">
        {/* Header with Featured Badge */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="font-bold text-lg mb-1 group-hover:text-indigo-600 transition-colors line-clamp-2">
              {resource.title}
            </h3>
            <p className="text-sm text-gray-600">{resource.sponsorName}</p>
          </div>
          {resource.featured && (
            <div className="ml-2 flex-shrink-0">
              <div className="flex items-center gap-1 px-2.5 py-1 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full">
                <Star className="w-3.5 h-3.5 text-white fill-white" />
                <span className="text-xs font-bold text-white">Featured</span>
              </div>
            </div>
          )}
        </div>

        {/* Resource Types */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {resource.resourceTypes.map((type) => (
            <span
              key={type}
              className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium border border-indigo-100"
            >
              {type}
            </span>
          ))}
        </div>

        {/* Description */}
        <p className="text-sm text-gray-600 mb-4 line-clamp-3">
          {resource.description}
        </p>

        {/* Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="truncate">
              {resource.location.city}, {resource.location.country}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="truncate">{resource.availability}</span>
          </div>
          {resource.capacity && (
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Users className="w-4 h-4 text-gray-400 flex-shrink-0" />
              <span className="truncate">{resource.capacity}</span>
            </div>
          )}
        </div>

        {/* Impact Areas */}
        <div className="pt-4 border-t border-gray-100 flex-grow">
          <p className="text-xs font-semibold text-gray-500 mb-2">
            Impact Areas
          </p>
          <div className="flex flex-wrap gap-1.5">
            {resource.impactAreas.slice(0, 3).map((area) => (
              <span
                key={area}
                className={`px-2 py-1 rounded-full text-xs font-medium border ${impactAreaClasses(area)}`}
              >
                {area}
              </span>
            ))}
            {resource.impactAreas.length > 3 && (
              <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600 border border-gray-200">
                +{resource.impactAreas.length - 3} more
              </span>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-auto pt-4 border-t border-gray-100">
          <button className="w-full py-2.5 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold text-sm hover:from-indigo-700 hover:to-purple-700 transition-all shadow-sm group-hover:shadow-md">
            View Details
          </button>
        </div>
      </div>
    </div>
  )
}
