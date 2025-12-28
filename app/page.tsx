'use client'

import { useState } from 'react'
import { Briefcase, TrendingUp, Search, Sparkles } from 'lucide-react'
import OpportunityCard from '@/components/OpportunityCard'
import FilterPanel from '@/components/FilterPanel'

export default function Home() {
  const [opportunities, setOpportunities] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    sector: 'tous',
    budget: 'tous',
    region: 'toutes'
  })

  const searchOpportunities = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/opportunities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(filters)
      })
      const data = await response.json()
      setOpportunities(data.opportunities)
    } catch (error) {
      console.error('Erreur:', error)
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-yellow-400" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Agent IA - Opportunités IT
            </h1>
          </div>
          <p className="text-xl text-blue-200">
            Découvrez les meilleures opportunités d'affaires en informatique
          </p>
        </div>

        {/* Filter Panel */}
        <FilterPanel
          filters={filters}
          setFilters={setFilters}
          onSearch={searchOpportunities}
          loading={loading}
        />

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-blue-400" />
              <div>
                <p className="text-sm text-blue-200">Opportunités</p>
                <p className="text-2xl font-bold text-white">{opportunities.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-green-400" />
              <div>
                <p className="text-sm text-blue-200">Valeur Totale</p>
                <p className="text-2xl font-bold text-white">
                  {opportunities.reduce((sum, opp) => sum + (opp.budget || 0), 0).toLocaleString()} €
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
            <div className="flex items-center gap-3">
              <Search className="w-8 h-8 text-purple-400" />
              <div>
                <p className="text-sm text-blue-200">Secteurs</p>
                <p className="text-2xl font-bold text-white">
                  {new Set(opportunities.map(o => o.sector)).size}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Opportunities List */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
            <p className="mt-4 text-white">Recherche d'opportunités en cours...</p>
          </div>
        )}

        {!loading && opportunities.length === 0 && (
          <div className="text-center py-12 bg-white/5 rounded-xl border border-white/10">
            <Sparkles className="w-16 h-16 text-blue-400 mx-auto mb-4" />
            <p className="text-xl text-white mb-2">Prêt à découvrir des opportunités ?</p>
            <p className="text-blue-200">Cliquez sur "Rechercher" pour commencer</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((opp, index) => (
            <OpportunityCard key={index} opportunity={opp} />
          ))}
        </div>
      </div>
    </main>
  )
}
