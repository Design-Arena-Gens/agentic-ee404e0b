import { Search, Filter } from 'lucide-react'

interface FilterPanelProps {
  filters: {
    sector: string
    budget: string
    region: string
  }
  setFilters: (filters: any) => void
  onSearch: () => void
  loading: boolean
}

export default function FilterPanel({ filters, setFilters, onSearch, loading }: FilterPanelProps) {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 mb-8 border border-white/20">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-blue-400" />
        <h2 className="text-xl font-bold text-white">Filtres de recherche</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* Secteur */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            Secteur
          </label>
          <select
            value={filters.sector}
            onChange={(e) => setFilters({ ...filters, sector: e.target.value })}
            className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="tous">Tous les secteurs</option>
            <option value="e-commerce">E-commerce</option>
            <option value="cloud">Cloud & Infrastructure</option>
            <option value="mobile">Mobile</option>
            <option value="ia">Intelligence Artificielle</option>
            <option value="web">Web Development</option>
            <option value="cybersécurité">Cybersécurité</option>
            <option value="automatisation">Automatisation</option>
            <option value="data">Data & Analytics</option>
            <option value="blockchain">Blockchain</option>
            <option value="crm">CRM</option>
            <option value="edtech">EdTech</option>
            <option value="iot">IoT</option>
          </select>
        </div>

        {/* Budget */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            Budget
          </label>
          <select
            value={filters.budget}
            onChange={(e) => setFilters({ ...filters, budget: e.target.value })}
            className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="tous">Tous les budgets</option>
            <option value="25k-50k">25k - 50k €</option>
            <option value="50k-100k">50k - 100k €</option>
            <option value="100k+">100k+ €</option>
          </select>
        </div>

        {/* Région */}
        <div>
          <label className="block text-sm font-medium text-blue-200 mb-2">
            Région
          </label>
          <select
            value={filters.region}
            onChange={(e) => setFilters({ ...filters, region: e.target.value })}
            className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="toutes">Toutes les régions</option>
            <option value="Île-de-France">Île-de-France</option>
            <option value="Auvergne-Rhône-Alpes">Auvergne-Rhône-Alpes</option>
            <option value="Nouvelle-Aquitaine">Nouvelle-Aquitaine</option>
            <option value="Occitanie">Occitanie</option>
            <option value="Hauts-de-France">Hauts-de-France</option>
            <option value="Provence-Alpes-Côte d'Azur">Provence-Alpes-Côte d'Azur</option>
            <option value="Grand Est">Grand Est</option>
            <option value="Bretagne">Bretagne</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <button
        onClick={onSearch}
        disabled={loading}
        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-300 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <Search className="w-5 h-5" />
        {loading ? 'Recherche en cours...' : 'Rechercher des opportunités'}
      </button>
    </div>
  )
}
