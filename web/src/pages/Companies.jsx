
import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  Search,
} from 'lucide-react'
import { companies } from '../data/companies'
import './Companies.css'
import { companyRecruitingData } from '../data/companyRecruiting'
import { supabase } from '../lib/supabaseClient'

function getInitials(name) {
  return name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()
}

function getLocations(item) {
  if (Array.isArray(item.locations)) return item.locations
  return item.locations ? [item.locations] : []
}

function getEmploymentTypes(item) {
  if (Array.isArray(item.employmentType)) return item.employmentType
  return item.employmentType ? [item.employmentType] : []
}

const recruitingCategories = [
  {
    id: 'timeline',
    number: '01',
    title: 'Recruiting timeline',
    description:
      'Application windows, recruiting cycles, deadlines, and program dates.',
    emptyMessage: 'No verified recruiting timeline has been added yet.',
  },
  {
    id: 'interviewProcess',
    number: '02',
    title: 'Interview process',
    description:
      'Interview stages, formats, and what candidates can expect.',
    emptyMessage: 'No verified interview process information has been added yet.',
  },
  {
    id: 'reportedQuestions',
    number: '03',
    title: 'Candidate-reported questions',
    description:
      'Questions shared by candidates who have gone through the process.',
    emptyMessage: 'No candidate-reported questions have been shared yet.',
  },
  {
    id: 'preparationInsights',
    number: '04',
    title: 'Preparation insights',
    description:
      'Advice and recurring themes to help candidates prepare.',
    emptyMessage: 'No preparation insights have been added yet.',
  },
]

const sourceLabels = {
  official: 'Company-verified',
  'candidate-reported': 'Candidate-reported',
  community: 'Community insight',
}

function createEmptyCommunityGroups() {
  return {
    timeline: [],
    interviewProcess: [],
    reportedQuestions: [],
    preparationInsights: [],
  }
}

function formatDate(value) {
  if (!value) return ''

  // Date-only values should not shift to the previous day
  // because of timezone conversion.
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(`${value}T12:00:00`)
    : new Date(value)

  if (Number.isNaN(date.getTime())) return value

  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function mapCommunityContributions(rows) {
  const categoryMap = {
    'recruiting-timeline': 'timeline',
    'interview-process': 'interviewProcess',
    'interview-question': 'reportedQuestions',
    'preparation-advice': 'preparationInsights',
  }

  const grouped = createEmptyCommunityGroups()

  rows.forEach((item) => {
    const targetCategory = categoryMap[item.category]

    if (!targetCategory) return

    const description = [
      item.publication_content,
      item.process_details,
      item.interview_format
        ? `Interview format: ${item.interview_format}`
        : '',
      item.interview_stage
        ? `Interview stage: ${item.interview_stage}`
        : '',
      item.application_open_date
        ? `Application opens: ${formatDate(item.application_open_date)}`
        : '',
      item.application_deadline
        ? `Application deadline: ${formatDate(item.application_deadline)}`
        : '',
      item.recruiting_event_date
        ? `Recruiting event: ${formatDate(item.recruiting_event_date)}`
        : '',
    ]
      .filter(Boolean)
      .join('\n\n')

    grouped[targetCategory].push({
      title: item.publication_title || 'Community contribution',
      description,
      role: item.role,
      sourceType: item.source_type || 'candidate-reported',
      date: formatDate(item.experience_date),
    })
  })

  return grouped
}


function Companies() {
  const [search, setSearch] = useState('')
  const [industry, setIndustry] = useState('All industries')
  const [view, setView] = useState('All companies')
  const [selectedCompany, setSelectedCompany] = useState(null)

  const [communityRecruitingInfo, setCommunityRecruitingInfo] = useState(
  createEmptyCommunityGroups(),
  )
  const [communityLoading, setCommunityLoading] = useState(false)

  useEffect(() => {
    const companySlug = selectedCompany?.slug

    if (!companySlug) {
      setCommunityRecruitingInfo(createEmptyCommunityGroups())
      return
    }

    let cancelled = false

    async function loadCommunityContributions() {
      setCommunityLoading(true)

      const { data, error } = await supabase
        .from('contributions')
        .select(`
          id,
          company_slug,
          role,
          category,
          interview_stage,
          source_type,
          publication_title,
          publication_content,
          experience_date,
          application_open_date,
          application_deadline,
          recruiting_event_date,
          interview_format,
          process_details,
          created_at
        `)
        .eq('company_slug', companySlug)
        .order('created_at', { ascending: false })
        .eq('status', 'approved')

      if (cancelled) return

      if (error) {
        console.error('Could not load community contributions:', error)
        setCommunityRecruitingInfo(createEmptyCommunityGroups())
      } else {
        setCommunityRecruitingInfo(
          mapCommunityContributions(data || []),
        )
      }

      setCommunityLoading(false)
    }

    loadCommunityContributions()

    return () => {
      cancelled = true
    }
  }, [selectedCompany?.slug])

  const industries = useMemo(
    () => [
      'All industries',
      ...new Set(companies.map((company) => company.industry).filter(Boolean)),
    ],
    [],
  )

  const filteredCompanies = useMemo(() => {
    return companies
      .filter((company) => {
        const matchesSearch =
          company.name.toLowerCase().includes(search.toLowerCase()) ||
          company.industry.toLowerCase().includes(search.toLowerCase())

        const matchesIndustry =
          industry === 'All industries' || company.industry === industry

        const matchesView =
          view === 'All companies' ||
          (view === 'Curated profiles' && company.source === 'curated') ||
          (view === 'Hiring now' && company.openOpportunityCount > 0)

        return matchesSearch && matchesIndustry && matchesView
      })
      .sort((a, b) => a.name.localeCompare(b.name))
  }, [search, industry, view])

  if (selectedCompany) {
    const company = companies.find(
      (item) => item.slug === selectedCompany.slug,
    ) || selectedCompany
    const recruitingInfo = companyRecruitingData[company.slug] || {}

    return (
      <main className="companies-page">
        <button
          className="company-back-button"
          onClick={() => setSelectedCompany(null)}
        >
          <ArrowLeft size={16} />
          Back to companies
        </button>

        <section className="company-profile-header">
          <div className="company-profile-mark">
            {getInitials(company.name)}
          </div>

          <div className="company-profile-heading">
            <span className="companies-eyebrow">COMPANY PROFILE</span>
            <h1>{company.name}</h1>
            <p>{company.industry}</p>
            <span className="company-profile-status">
              {company.profileStatus}
            </span>
          </div>

          {company.careerUrl && (
            <a
              className="company-career-link"
              href={company.careerUrl}
              target="_blank"
              rel="noreferrer"
            >
              Career site <ArrowUpRight size={16} />
            </a>
          )}
        </section>

        
        <section className="company-snapshot">
          <div className="company-snapshot-heading">
            <div>
              <span className="companies-eyebrow">GET TO KNOW THE COMPANY</span>
              <h2>Company snapshot</h2>
            </div>

            {company.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="company-website-link"
              >
                Visit website <ArrowUpRight size={15} />
              </a>
            )}
          </div>

          <div className="company-snapshot-content">
            <div className="company-snapshot-block">
              <span>ABOUT THE COMPANY</span>
              <p>
                {company.description ||
                  `We're building a company profile for ${company.name}. More information about its business and background is coming soon.`}
              </p>
            </div>

            <div className="company-snapshot-block">
              <span>PRODUCTS & TECHNOLOGY</span>
              <p>
                {company.productFocus ||
                  'Product areas and areas of innovation will be added as this profile is developed.'}
              </p>
            </div>
          </div>
            {company.profileSourceUrl && (
              <a
                className="company-snapshot-source"
                href={company.profileSourceUrl}
                target="_blank"
                rel="noreferrer"
              >
                Company information from an official source
                <ArrowUpRight size={13} />
              </a>
            )}
        </section>



        <section className="company-profile-stats">
          <div>
            <strong>{company.opportunityCount}</strong>
            <span>Total opportunities</span>
          </div>
          <div>
            <strong>{company.openOpportunityCount}</strong>
            <span>Currently open</span>
          </div>
        </section>

        <section className="company-intelligence">
          <div className="companies-section-heading">
            <div>
              <span className="companies-eyebrow">GO BEYOND THE JOB POSTING</span>
              <h2>Recruiting intelligence</h2>
              <p>
                Learn about {company.name}'s recruiting process through
                official information and shared candidate experiences.
              </p>
            </div>
          </div>

          <div className="company-source-legend">
            <span><i className="source-dot official-dot" /> Official</span>
            <span><i className="source-dot candidate-dot" /> Candidate-reported</span>
            <span><i className="source-dot community-dot" /> Community insight</span>
          </div>

          <div className="company-intelligence-grid">
            {recruitingCategories.map((category) => {
              const entries = [
                ...(recruitingInfo[category.id] || []),
                ...(communityRecruitingInfo[category.id] || []),
              ]

              return (
                <article className="company-intelligence-card" key={category.id}>
                  <span className="company-intelligence-number">
                    {category.number}
                  </span>

                  <h3>{category.title}</h3>
                  <p className="company-intelligence-description">
                    {category.description}
                  </p>

                  {communityLoading && entries.length === 0 ? (
                    <div className="company-intelligence-empty">
                      <span>LOADING CONTRIBUTIONS</span>
                      <p>Checking for approved community insights...</p>
                    </div>
                  ) : entries.length > 0 ? (
                    <div className="company-intelligence-entries">
                      {entries.map((entry, index) => (
                        <div
                          className="company-intelligence-entry"
                          key={`${entry.title}-${index}`}
                        >
                          <div className="company-entry-meta">
                            <span className={`source-label source-${entry.sourceType}`}>
                              {sourceLabels[entry.sourceType] || 'Unspecified source'}
                            </span>

                            {entry.date && <span>{entry.date}</span>}
                          </div>

                          <h4>{entry.title}</h4>
                          <p>{entry.description}</p>

                          {entry.role && (
                            <span className="company-entry-role">
                              Role: {entry.role}
                            </span>
                          )}

                          {entry.sourceUrl && (
                            <a
                              href={entry.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="company-entry-source-link"
                            >
                              View source <ArrowUpRight size={14} />
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="company-intelligence-empty">
                      <span>MORE INFORMATION COMING</span>
                      <p>{category.emptyMessage}</p>
                    </div>
                  )}
                </article>
              )
            })}
          </div>

          <p className="company-intelligence-note">
            Recruiting information is labeled by source. Candidate experiences
            reflect individual reports and may vary by role and recruiting cycle.
          </p>
        </section>


        <section className="company-listings-section">
          <div className="companies-section-heading">
            <div>
              <span className="companies-eyebrow">EXPLORE ROLES</span>
              <h2>Opportunities at {company.name}</h2>
            </div>
          </div>

          {company.opportunities.length > 0 ? (
            <div className="company-listings">
              {company.opportunities.map((item, index) => {
                const isOpen = String(item.status || '')
                  .toLowerCase()
                  .includes('open')

                return (
                  <article
                    className="company-listing-card"
                    key={`${item.role}-${index}`}
                  >
                    <div className="company-listing-main">
                      <h3>{item.role}</h3>
                      <div className="company-listing-meta">
                        {item.roleType && <span>{item.roleType}</span>}
                        {getEmploymentTypes(item).map((type) => (
                          <span key={type}>{type}</span>
                        ))}
                        {getLocations(item).map((location) => (
                          <span key={location}>{location}</span>
                        ))}
                        {item.startTerm && <span>{item.startTerm}</span>}
                      </div>
                    </div>

                    <div className="company-listing-action">
                      <span className={isOpen ? 'listing-open' : 'listing-closed'}>
                        {isOpen ? 'Open' : 'Closed'}
                      </span>
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${item.role}`}
                        >
                          <ArrowUpRight size={18} />
                        </a>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="companies-empty">
              No opportunities are listed for this company yet.
            </p>
          )}
        </section>
      </main>
    )
  }

  return (
    <main className="companies-page">
      <section className="companies-hero">
        <div className="companies-eyebrow">
          <span className="companies-eyebrow-line" />
          THE COMPANY DIRECTORY
        </div>

        <h1>
          Know the companies.
          <br />
          <span>Find your next move.</span>
        </h1>

        <p>
          Explore employers, learn about their opportunities, and discover
          where your product career could take you.
        </p>

        <div className="companies-total">
          <strong>{companies.length}</strong>
          <span>companies in the directory</span>
        </div>
      </section>

      <section className="companies-directory">
        <div className="companies-directory-heading">
          <div>
            <span className="companies-eyebrow">EXPLORE</span>
            <h2>Company directory</h2>
          </div>
          <span className="companies-result-count">
            {filteredCompanies.length} companies
          </span>
        </div>

        <div className="companies-controls">
          <label className="companies-search">
            <Search size={18} />
            <input
              type="search"
              placeholder="Search companies..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <select
            value={industry}
            onChange={(event) => setIndustry(event.target.value)}
            aria-label="Filter by industry"
          >
            {industries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <div className="companies-filter-tabs">
          {['All companies', 'Curated profiles', 'Hiring now'].map((item) => (
            <button
              key={item}
              className={view === item ? 'active' : ''}
              onClick={() => setView(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {filteredCompanies.length > 0 ? (
          <div className="companies-grid">
            {filteredCompanies.map((company) => (
              <button
                className="company-card"
                key={company.slug}
                onClick={() => setSelectedCompany(company)}
              >
                <div className="company-card-top">
                  <div className="company-card-mark">
                    {getInitials(company.name)}
                  </div>
                  <ArrowUpRight size={19} className="company-card-arrow" />
                </div>

                <div className="company-card-info">
                  <span className="company-card-industry">
                    {company.industry}
                  </span>
                  <h3>{company.name}</h3>
                </div>

                <div className="company-card-bottom">
                  <span>
                    <BriefcaseBusiness size={14} />
                    {company.opportunityCount}{' '}
                    {company.opportunityCount === 1
                      ? 'opportunity'
                      : 'opportunities'}
                  </span>
                  <span className="company-open-count">
                    {company.openOpportunityCount} open
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="companies-empty-state">
            <Building2 size={30} />
            <h3>No companies found</h3>
            <p>Try another search or change your filters.</p>
          </div>
        )}
      </section>
    </main>
  )
}

export default Companies
