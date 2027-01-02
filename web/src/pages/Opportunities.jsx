
import { useMemo, useState } from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { opportunities } from '../data/opportunities'
import './Opportunities.css'

function getLocations(item) {
  return Array.isArray(item.locations) ? item.locations : []
}

function getTerms(item) {
  return Array.isArray(item.startTerm) ? item.startTerm : []
}

function getEmploymentTypes(item) {
  if (Array.isArray(item.employmentType)) {
    return item.employmentType
  }

  return item.employmentType ? [item.employmentType] : []
}

function isOpen(item) {
  return String(item.status || '').toLowerCase().includes('open')
}

export default function Opportunities() {

  const [search, setSearch] = useState('')
  const [roleType, setRoleType] = useState('All role types')
  const [employmentType, setEmploymentType] = useState('All types')
  const [location, setLocation] = useState('All locations')
  const [status, setStatus] = useState('Open')

  const roleTypes = useMemo(
    () => [...new Set(opportunities.map((item) => item.roleType).filter(Boolean))].sort(),
    [],
  )

  const employmentTypes = useMemo(
    () =>
      [
        ...new Set(
          opportunities.flatMap(getEmploymentTypes).filter(Boolean)
        ),
      ].sort(),
    [],
  )

  const locations = useMemo(
    () => [...new Set(opportunities.flatMap(getLocations).filter(Boolean))].sort(),
    [],
  )

  const filteredOpportunities = useMemo(() => {
    const query = search.trim().toLowerCase()

    return opportunities
      .filter((item) => {
        const searchableText = [
          item.company,
          item.role,
          item.roleType,
          ...getEmploymentTypes(item),
          ...getLocations(item),
          ...getTerms(item),
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()

        const matchesSearch = !query || searchableText.includes(query)
        const matchesRole = roleType === 'All role types' || item.roleType === roleType
        
        const matchesEmployment =
          employmentType === 'All types' ||
          getEmploymentTypes(item).includes(employmentType)

        const matchesLocation =
          location === 'All locations' || getLocations(item).includes(location)
        const matchesStatus =
          status === 'All' ||
          (status === 'Open' && isOpen(item)) ||
          (status === 'Closed' && !isOpen(item))

        return (
          matchesSearch &&
          matchesRole &&
          matchesEmployment &&
          matchesLocation &&
          matchesStatus
        )
      })
      .sort((a, b) => {
        // Most recently added opportunities appear first.
        return String(b.dateAdded || '').localeCompare(String(a.dateAdded || ''))
      })
  }, [search, roleType, employmentType, location, status])

  const openCount = opportunities.filter(isOpen).length

  function clearFilters() {
    setSearch('')
    setRoleType('All role types')
    setEmploymentType('All types')
    setLocation('All locations')
    setStatus('Open')
  }

  const hasActiveFilters =
    search ||
    roleType !== 'All role types' ||
    employmentType !== 'All types' ||
    location !== 'All locations' ||
    status !== 'Open'

  return (
    <main className="opportunities-page">
      <section className="opportunities-hero">
        <div className="opportunities-eyebrow">
          <span className="eyebrow-line" />
          THE OPPORTUNITY BOARD
        </div>

        <div className="opportunities-heading-row">
          <div>
            <h1>
              Find your
              <br />
              <span>next opportunity.</span>
            </h1>
            <p className="opportunities-intro">
              A place to discover internships, co-ops, and early-career
              opportunities across product and technology.
            </p>
          </div>

          <div className="opportunities-stat">
            <span className="stat-number">{openCount}</span>
            <span className="stat-label">OPEN OPPORTUNITIES</span>
          </div>
        </div>
      </section>

      <section className="opportunities-content">
        <div className="opportunities-toolbar">
          <div className="opportunities-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search roles, companies, or keywords..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search opportunities"
            />
            {search && (
              <button
                className="clear-search"
                onClick={() => setSearch('')}
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="results-count">
            <SlidersHorizontal size={16} />
            {filteredOpportunities.length} results
          </div>
        </div>

        <div className="opportunities-filters">
          <label>
            <span>ROLE TYPE</span>
            <select value={roleType} onChange={(event) => setRoleType(event.target.value)}>
              <option>All role types</option>
              {roleTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>

          <label>
            <span>EMPLOYMENT</span>
            <select
              value={employmentType}
              onChange={(event) => setEmploymentType(event.target.value)}
            >
              <option>All types</option>
              {employmentTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </label>

          <label>
            <span>LOCATION</span>
            <select value={location} onChange={(event) => setLocation(event.target.value)}>
              <option>All locations</option>
              {locations.map((place) => (
                <option key={place} value={place}>{place}</option>
              ))}
            </select>
          </label>

          <label>
            <span>STATUS</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option>Open</option>
              <option>Closed</option>
              <option>All</option>
            </select>
          </label>

          {hasActiveFilters && (
            <button className="reset-filters" onClick={clearFilters}>
              Reset filters <X size={14} />
            </button>
          )}
        </div>

        <div className="opportunities-list-heading">
          <span>OPPORTUNITIES</span>
          <span>NEWEST FIRST</span>
        </div>

        <div className="opportunity-list">
          {filteredOpportunities.length > 0 ? (
            filteredOpportunities.map((item, index) => (
              <article
                className="opportunity-card"
                key={`${item.company}-${item.role}-${index}`}
              >
                <div className="opportunity-company-mark">
                  {String(item.company || '?').charAt(0).toUpperCase()}
                </div>

                <div className="opportunity-main">
                  <div className="opportunity-company">{item.company}</div>
                  <h2>{item.role}</h2>

                  <div className="opportunity-meta">
                    {item.roleType && (
                      <span><BriefcaseBusiness size={14} /> {item.roleType}</span>
                    )}

                    {getEmploymentTypes(item).length > 0 && (
                      <span>{getEmploymentTypes(item).join(' · ')}</span>
                    )}

                    {getLocations(item).length > 0 && (
                      <span><MapPin size={14} /> {getLocations(item).join(', ')}</span>
                    )}
                    {getTerms(item).length > 0 && (
                      <span><CalendarDays size={14} /> {getTerms(item).join(', ')}</span>
                    )}
                  </div>
                </div>

                <div className="opportunity-card-action">
                  <span className={`opportunity-status ${isOpen(item) ? 'is-open' : 'is-closed'}`}>
                    <span className="status-dot" />
                    {isOpen(item) ? 'Open' : 'Closed'}
                  </span>

                  {item.link ? (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="opportunity-apply"
                      aria-label={`View ${item.role} at ${item.company}`}
                    >
                      View role <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <span className="opportunity-no-link">No link available</span>
                  )}
                </div>
              </article>
            ))
          ) : (
            <div className="opportunities-empty">
              <div className="empty-icon"><Search size={23} /></div>
              <h2>No opportunities found.</h2>
              <p>Try changing your search or adjusting your filters.</p>
              <button onClick={clearFilters}>Clear all filters</button>
            </div>
          )}
        </div>

        <div className="opportunities-bottom-note">
          <span>PM RECRUITING HUB</span>
          <span>Keep exploring. Your next move is out there.</span>
        </div>
      </section>
    </main>
  )
}
