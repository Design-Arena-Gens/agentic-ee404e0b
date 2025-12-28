import { Briefcase, MapPin, Clock, Euro, Zap, Tag } from 'lucide-react'

interface Opportunity {
  title: string
  description: string
  sector: string
  budget: number
  region: string
  deadline: string
  technologies: string[]
  priority: string
  contact: string
}

export default function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
  const priorityColors = {
    'Très Haute': 'bg-red-500',
    'Haute': 'bg-orange-500',
    'Moyenne': 'bg-yellow-500',
    'Basse': 'bg-green-500'
  }

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-xl font-bold text-white flex-1">{opportunity.title}</h3>
        <span className={`${priorityColors[opportunity.priority as keyof typeof priorityColors]} text-white text-xs px-3 py-1 rounded-full font-semibold`}>
          {opportunity.priority}
        </span>
      </div>

      {/* Description */}
      <p className="text-blue-100 mb-4 text-sm leading-relaxed">
        {opportunity.description}
      </p>

      {/* Details */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-blue-200">
          <Tag className="w-4 h-4" />
          <span>{opportunity.sector}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-blue-200">
          <Euro className="w-4 h-4" />
          <span className="font-semibold text-green-300">{opportunity.budget.toLocaleString()} €</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-blue-200">
          <MapPin className="w-4 h-4" />
          <span>{opportunity.region}</span>
        </div>

        <div className="flex items-center gap-2 text-sm text-blue-200">
          <Clock className="w-4 h-4" />
          <span>{opportunity.deadline}</span>
        </div>
      </div>

      {/* Technologies */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-blue-200 font-semibold">Technologies:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {opportunity.technologies.map((tech, idx) => (
            <span
              key={idx}
              className="bg-blue-500/20 text-blue-100 text-xs px-2 py-1 rounded border border-blue-400/30"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="pt-4 border-t border-white/10">
        <a
          href={`mailto:${opportunity.contact}`}
          className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-4 py-2 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-semibold text-sm"
        >
          <Briefcase className="w-4 h-4" />
          Postuler
        </a>
      </div>
    </div>
  )
}
