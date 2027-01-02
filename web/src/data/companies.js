
import { opportunities } from './opportunities'
import { companyRecruitingData } from './companyRecruiting'

// Manually curated company profiles.
// Add companies here even when they have no active opportunities.

const curatedCompanies = [
  {
    slug: 'apple',
    name: 'Apple',
    aliases: ['Apple Inc.', 'Apple Inc'],
    industry: 'Consumer Technology',
    description:
      'Apple designs and develops consumer technology products and services, spanning personal devices, software platforms, and digital services.',
    productFocus:
      'iPhone, iPad, Mac, Apple Watch, AirPods, Apple Vision Pro, iOS, macOS, and services including iCloud, Apple Music, and Apple Pay.',
    website: 'https://www.apple.com/',
    careerUrl: 'https://jobs.apple.com/',
    profileSourceUrl:
      'https://www.apple.com/newsroom/2025/01/apple-reports-first-quarter-results/',
  },
  {
    slug: 'nvidia',
    name: 'NVIDIA',
    aliases: ['NVIDIA Corporation', 'Nvidia Corporation'],
    industry: 'Semiconductors & AI',
    description:
      'NVIDIA develops accelerated computing technologies that power artificial intelligence, high-performance computing, graphics, and applications across multiple industries.',
    productFocus:
      'GPUs, AI computing platforms, data center infrastructure, CUDA software, robotics, autonomous vehicle technologies, and digital twins.',
    website: 'https://www.nvidia.com/',
    careerUrl: 'https://www.nvidia.com/en-us/about-nvidia/careers/',
    profileSourceUrl: 'https://www.nvidia.com/en-us/about-nvidia/',
  },
  {
    slug: 'united-airlines',
    name: 'United Airlines',
    aliases: ['United', 'United Airlines Inc.'],
    industry: 'Aviation & Transportation',
    description:
      'United Airlines operates a global passenger and cargo airline, connecting travelers and businesses across domestic and international markets.',
    productFocus:
      'Commercial air travel, cargo transportation, MileagePlus loyalty programs, digital booking tools, onboard technology, and customer experience services.',
    website: 'https://www.united.com/',
    careerUrl: 'https://careers.united.com/',
    profileSourceUrl: 'https://ir.united.com/',
  },
]


function createSlug(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const companyMap = new Map()
const companyAliases = new Map()

// Add manually curated profiles first.
curatedCompanies.forEach((company) => {
  companyMap.set(company.slug, {
    ...company,
    source: 'curated',
    opportunities: [],
  })

  companyAliases.set(company.slug, company.slug)

  company.aliases?.forEach((alias) => {
    companyAliases.set(createSlug(alias), company.slug)
  })
})

// Add companies discovered in opportunity records.
opportunities.forEach((opportunity) => {
  if (!opportunity.company) return

  const originalSlug = createSlug(opportunity.company)
  const slug = companyAliases.get(originalSlug) || originalSlug

  if (!companyMap.has(slug)) {
    companyMap.set(slug, {
      slug,
      name: opportunity.company,
      industry: 'Not categorized',
      description: '',
      productFocus: '',
      website: '',
      careerUrl: '',
      source: 'automatic',
      opportunities: [],
    })
  }

  companyMap.get(slug).opportunities.push(opportunity)
})

function getProfileStatus(company) {
  const recruiting = companyRecruitingData[company.slug] || {}

  const hasOverview = Boolean(
    company.description && company.productFocus
  )

  const hasLinks = Boolean(
    company.website && company.careerUrl
  )

  const hasRecruitingInfo = Boolean(
    recruiting.timeline?.length ||
    recruiting.interviewProcess?.length
  )

  const hasCommunityInfo = Boolean(
    recruiting.reportedQuestions?.length ||
    recruiting.preparationInsights?.length
  )

  if (hasCommunityInfo) return 'Community insights available'
  if (hasRecruitingInfo) return 'In development'
  if (hasOverview && hasLinks) return 'Basic profile'

  return 'Profile in development'
}

export const companies = [...companyMap.values()]
  .map((company) => ({
    ...company,
    opportunityCount: company.opportunities.length,
    openOpportunityCount: company.opportunities.filter((item) =>
      String(item.status || '').toLowerCase().includes('open')
    ).length,
    profileStatus: getProfileStatus(company),
  }))
  .sort((a, b) => a.name.localeCompare(b.name))
