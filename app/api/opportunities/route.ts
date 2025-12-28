import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { sector, budget, region } = await request.json()

  // Simulated AI-generated opportunities based on filters
  const opportunities = generateOpportunities(sector, budget, region)

  return NextResponse.json({ opportunities })
}

function generateOpportunities(sector: string, budget: string, region: string) {
  const allOpportunities = [
    {
      title: "Développement d'une plateforme e-commerce",
      description: "Une entreprise de retail cherche à digitaliser son activité avec une solution e-commerce complète incluant paiement, gestion de stock et CRM.",
      sector: "E-commerce",
      budget: 85000,
      budgetRange: "50k-100k",
      region: "Île-de-France",
      deadline: "3-6 mois",
      technologies: ["React", "Node.js", "PostgreSQL", "Stripe"],
      priority: "Haute",
      contact: "contact@retail-company.fr"
    },
    {
      title: "Migration Cloud Azure",
      description: "PME du secteur bancaire recherche expertise pour migrer infrastructure on-premise vers Azure avec sécurité renforcée et conformité RGPD.",
      sector: "Cloud & Infrastructure",
      budget: 120000,
      budgetRange: "100k+",
      region: "Île-de-France",
      deadline: "6-12 mois",
      technologies: ["Azure", "DevOps", "Kubernetes", "Terraform"],
      priority: "Très Haute",
      contact: "it@bank-group.fr"
    },
    {
      title: "Application mobile de santé",
      description: "Startup healthtech cherche développeur pour créer app mobile de suivi santé connectée aux objets IoT médicaux.",
      sector: "Mobile",
      budget: 45000,
      budgetRange: "25k-50k",
      region: "Auvergne-Rhône-Alpes",
      deadline: "3-6 mois",
      technologies: ["React Native", "Firebase", "IoT", "HealthKit"],
      priority: "Moyenne",
      contact: "dev@healthtech-startup.com"
    },
    {
      title: "Système IA de recommandation",
      description: "Plateforme de streaming vidéo cherche expert IA pour développer moteur de recommandation personnalisé avec ML.",
      sector: "Intelligence Artificielle",
      budget: 95000,
      budgetRange: "50k-100k",
      region: "Île-de-France",
      deadline: "6-12 mois",
      technologies: ["Python", "TensorFlow", "AWS", "Docker"],
      priority: "Haute",
      contact: "ml@streaming-platform.com"
    },
    {
      title: "Refonte site web corporate",
      description: "Grande entreprise industrielle souhaite refondre site vitrine avec design moderne, multilingue et accessible.",
      sector: "Web Development",
      budget: 32000,
      budgetRange: "25k-50k",
      region: "Nouvelle-Aquitaine",
      deadline: "1-3 mois",
      technologies: ["Next.js", "TypeScript", "Tailwind", "Strapi"],
      priority: "Moyenne",
      contact: "marketing@industrial-corp.fr"
    },
    {
      title: "Solution de cybersécurité",
      description: "Entreprise fintech recherche consultant pour audit sécurité, tests d'intrusion et mise en place SOC.",
      sector: "Cybersécurité",
      budget: 78000,
      budgetRange: "50k-100k",
      region: "Île-de-France",
      deadline: "3-6 mois",
      technologies: ["Security", "Penetration Testing", "SIEM", "ISO 27001"],
      priority: "Très Haute",
      contact: "security@fintech-company.com"
    },
    {
      title: "Automatisation RPA",
      description: "Service administratif public cherche solution RPA pour automatiser tâches répétitives et réduire coûts opérationnels.",
      sector: "Automatisation",
      budget: 55000,
      budgetRange: "50k-100k",
      region: "Occitanie",
      deadline: "3-6 mois",
      technologies: ["UiPath", "Power Automate", "Python", "API"],
      priority: "Moyenne",
      contact: "digital@service-public.gouv.fr"
    },
    {
      title: "Data Analytics Dashboard",
      description: "Chaîne de magasins recherche développeur pour créer dashboard analytics temps réel avec visualisations interactives.",
      sector: "Data & Analytics",
      budget: 42000,
      budgetRange: "25k-50k",
      region: "Hauts-de-France",
      deadline: "1-3 mois",
      technologies: ["Power BI", "Python", "SQL", "Azure"],
      priority: "Haute",
      contact: "data@retail-chain.fr"
    },
    {
      title: "Blockchain pour supply chain",
      description: "Entreprise logistique veut implémenter blockchain pour traçabilité et transparence supply chain internationale.",
      sector: "Blockchain",
      budget: 135000,
      budgetRange: "100k+",
      region: "Provence-Alpes-Côte d'Azur",
      deadline: "6-12 mois",
      technologies: ["Ethereum", "Solidity", "Web3", "Smart Contracts"],
      priority: "Haute",
      contact: "innovation@logistics-corp.com"
    },
    {
      title: "CRM sur mesure Salesforce",
      description: "PME B2B cherche consultant Salesforce pour personnalisation CRM et intégration avec outils existants.",
      sector: "CRM",
      budget: 38000,
      budgetRange: "25k-50k",
      region: "Grand Est",
      deadline: "3-6 mois",
      technologies: ["Salesforce", "Apex", "Lightning", "API"],
      priority: "Moyenne",
      contact: "crm@b2b-company.fr"
    },
    {
      title: "Plateforme EdTech",
      description: "Établissement éducatif recherche développement plateforme e-learning interactive avec visioconférence et gamification.",
      sector: "EdTech",
      budget: 67000,
      budgetRange: "50k-100k",
      region: "Bretagne",
      deadline: "6-12 mois",
      technologies: ["Vue.js", "WebRTC", "MongoDB", "WebSockets"],
      priority: "Moyenne",
      contact: "tech@education-platform.fr"
    },
    {
      title: "IoT pour smart building",
      description: "Promoteur immobilier veut intégrer solution IoT pour gestion intelligente énergie et confort dans immeubles neufs.",
      sector: "IoT",
      budget: 92000,
      budgetRange: "50k-100k",
      region: "Île-de-France",
      deadline: "6-12 mois",
      technologies: ["IoT", "MQTT", "Azure IoT", "Time Series DB"],
      priority: "Haute",
      contact: "innovation@real-estate-dev.com"
    }
  ]

  // Filter based on criteria
  let filtered = allOpportunities

  if (sector !== 'tous') {
    filtered = filtered.filter(opp =>
      opp.sector.toLowerCase().includes(sector.toLowerCase()) ||
      sector.toLowerCase().includes(opp.sector.toLowerCase())
    )
  }

  if (budget !== 'tous') {
    filtered = filtered.filter(opp => opp.budgetRange === budget)
  }

  if (region !== 'toutes') {
    filtered = filtered.filter(opp => opp.region === region)
  }

  // Shuffle and return
  return filtered.sort(() => Math.random() - 0.5)
}
