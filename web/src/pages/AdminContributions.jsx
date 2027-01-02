import { useEffect, useMemo, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Inbox,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import './AdminContributions.css'
import { supabase } from '../lib/supabaseClient'


const statusOptions = [
  'All submissions',
  'pending',
  'in-review',
  'approved',
  'rejected',
]

const statusLabels = {
  pending: 'Pending',
  'in-review': 'In review',
  approved: 'Approved',
  rejected: 'Rejected',
}

const categoryLabels = {
  'recruiting-timeline': 'Recruiting timeline',
  'interview-process': 'Interview process',
  'interview-question': 'Interview question',
  'preparation-advice': 'Preparation advice',
}

function formatDate(value) {
  if (!value) return 'Not provided'

  return new Date(value).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

function mapContribution(row) {
  return {
    id: row.id,
    companySlug: row.company_slug,
    role: row.role,
    employmentType: row.employment_type,
    recruitingCycle: row.recruiting_cycle,
    category: row.category,
    interviewStage: row.interview_stage,
    experienceDate: row.experience_date,
    title: row.title,
    content: row.content,
    sourceType: row.source_type,
    contributorConsent: row.contributor_consent,
    publishAnonymously: row.publish_anonymously,
    applicationOpenDate: row.application_open_date,
    applicationDeadline: row.application_deadline,
    recruitingEventDate: row.recruiting_event_date,
    interviewFormat: row.interview_format,
    processDetails: row.process_details,
    status: row.status,
    moderatorNotes: row.moderator_notes,
    rejectionReason: row.rejection_reason,
    publicationTitle: row.publication_title,
    publicationContent: row.publication_content,
    editedAt: row.edited_at,
    reviewedAt: row.reviewed_at,
    reviewedBy: row.reviewed_by,
    submittedAt: row.created_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    isDemo: false,
  }
}


function AdminContributions() {
  const [submissions, setSubmissions] = useState([])
  const [loadingSubmissions, setLoadingSubmissions] = useState(true)
  const [loadError, setLoadError] = useState('')


  const [status, setStatus] = useState('All submissions')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [moderatorNotes, setModeratorNotes] = useState('')
  const [rejectionReason, setRejectionReason] = useState('')
  const [actionMessage, setActionMessage] = useState('')
  const [publicationTitle, setPublicationTitle] = useState('')
  const [publicationContent, setPublicationContent] = useState('')

  useEffect(() => {
    async function fetchSubmissions() {
      setLoadingSubmissions(true)
      setLoadError('')

      const { data, error } = await supabase
        .from('contributions')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Could not load contributions:', error)
        setLoadError('Could not load submissions. Please refresh and try again.')
        setLoadingSubmissions(false)
        return
      }

      setSubmissions((data || []).map(mapContribution))
      setLoadingSubmissions(false)
    }

    fetchSubmissions()
  }, [])

  const counts = useMemo(() => ({
    pending: submissions.filter((item) => item.status === 'pending').length,
    inReview: submissions.filter((item) => item.status === 'in-review').length,
    approved: submissions.filter((item) => item.status === 'approved').length,
    rejected: submissions.filter((item) => item.status === 'rejected').length,
  }), [submissions])

  const filteredContributions = useMemo(() => {
    return submissions.filter((item) => {
      const matchesStatus =
        status === 'All submissions' || item.status === status

      const searchText = [
        item.title,
        item.companySlug,
        item.role,
        item.category,
      ].filter(Boolean).join(' ').toLowerCase()

      return matchesStatus && searchText.includes(search.toLowerCase())
    })
  }, [submissions, status, search])

  const selectedSubmission = submissions.find(
    (item) => item.id === selectedId,
  )

  function selectSubmission(item) {
    setSelectedId(item.id)
    setModeratorNotes(item.moderatorNotes || '')
    setRejectionReason(item.rejectionReason || '')
    setPublicationTitle(item.publicationTitle || item.title || '')
    setPublicationContent(item.publicationContent || item.content || '')
    setActionMessage('')
  }

  async function updateSubmission(updates) {
    if (!selectedId) return false

    const columnMap = {
      companySlug: 'company_slug',
      role: 'role',
      employmentType: 'employment_type',
      recruitingCycle: 'recruiting_cycle',
      category: 'category',
      interviewStage: 'interview_stage',
      experienceDate: 'experience_date',
      title: 'title',
      content: 'content',
      sourceType: 'source_type',
      contributorConsent: 'contributor_consent',
      publishAnonymously: 'publish_anonymously',
      applicationOpenDate: 'application_open_date',
      applicationDeadline: 'application_deadline',
      recruitingEventDate: 'recruiting_event_date',
      interviewFormat: 'interview_format',
      processDetails: 'process_details',
      status: 'status',
      moderatorNotes: 'moderator_notes',
      rejectionReason: 'rejection_reason',
      publicationTitle: 'publication_title',
      publicationContent: 'publication_content',
      editedAt: 'edited_at',
      reviewedAt: 'reviewed_at',
      reviewedBy: 'reviewed_by',
    }

    const databaseUpdates = {}

    Object.entries(updates).forEach(([key, value]) => {
      const column = columnMap[key]
      if (column) databaseUpdates[column] = value
    })

    databaseUpdates.updated_at = new Date().toISOString()

    const { error } = await supabase
      .from('contributions')
      .update(databaseUpdates)
      .eq('id', selectedId)

    if (error) {
      console.error('Could not update contribution:', error)
      setActionMessage('Could not save changes. Please try again.')
      return false
    }

    setSubmissions((current) =>
      current.map((item) =>
        item.id === selectedId
          ? { ...item, ...updates, updatedAt: databaseUpdates.updated_at }
          : item,
      ),
    )

    return true
  }

  async function saveNotes() {
    const saved = await updateSubmission({ moderatorNotes })

    if (saved) {
      setActionMessage('Moderator notes saved successfully.')
    }
  }

  async function savePublicationEdits() {
    if (!publicationTitle.trim() || !publicationContent.trim()) {
      setActionMessage('Publication title and content cannot be empty.')
      return
    }

    const saved = await updateSubmission({
      publicationTitle: publicationTitle.trim(),
      publicationContent: publicationContent.trim(),
      editedAt: new Date().toISOString(),
    })

    if (saved) {
      setActionMessage('Publication edits saved successfully.')
    }
  }


  async function markInReview() {
    const saved = await updateSubmission({
      status: 'in-review',
    })

    if (saved) {
      setActionMessage('Submission moved to In review.')
    }
  }

  async function approveSubmission() {
    if (!publicationTitle.trim() || !publicationContent.trim()) {
      setActionMessage('Publication title and content cannot be empty.')
      return
    }

    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
      setActionMessage('Could not verify your moderator account.')
      return
    }

    const now = new Date().toISOString()

    const saved = await updateSubmission({
      status: 'approved',
      moderatorNotes,
      rejectionReason: '',
      publicationTitle: publicationTitle.trim(),
      publicationContent: publicationContent.trim(),
      editedAt: now,
      reviewedAt: now,
      reviewedBy: user.id,
    })

    if (saved) {
      setRejectionReason('')
      setActionMessage('Contribution approved and published!')
    }
  }

  async function rejectSubmission() {
    if (!rejectionReason.trim()) {
      setActionMessage('Please provide a rejection reason first.')
      return
    }

    const { data: { user }, error } = await supabase.auth.getUser()

    if (error || !user) {
      setActionMessage('Could not verify your moderator account.')
      return
    }

    const saved = await updateSubmission({
      status: 'rejected',
      moderatorNotes,
      rejectionReason: rejectionReason.trim(),
      reviewedAt: new Date().toISOString(),
      reviewedBy: user.id,
    })

    if (saved) {
      setActionMessage('Submission rejected successfully.')
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-topline">
        <a href="/" className="admin-back-link">
          <ArrowLeft size={15} />
          Back to PMRH
        </a>

        <span className="admin-access-label">
          <ShieldCheck size={15} />
          ADMINISTRATION
        </span>
      </div>

      <section className="admin-hero">
        <div className="companies-eyebrow">
          <span className="companies-eyebrow-line" />
          COMMUNITY MANAGEMENT
        </div>

        <h1>
          Contribution
          <br />
          <span>review.</span>
        </h1>

        <p>
          Review candidate experiences and community insights
          before they become part of the PMRH knowledge base.
        </p>
      </section>

      <section className="admin-demo-notice">
        <ShieldCheck size={17} />
        <p>
          <strong>Live moderation environment.</strong> Submissions are stored
          securely in Supabase. Contributions remain private until approved.
        </p>
      </section>

      <section className="admin-stats">
        <article className="admin-stat-card">
          <Clock3 size={19} />
          <strong>{counts.pending}</strong>
          <span>Pending</span>
        </article>

        <article className="admin-stat-card">
          <Inbox size={19} />
          <strong>{counts.inReview}</strong>
          <span>In review</span>
        </article>

        <article className="admin-stat-card">
          <CheckCircle2 size={19} />
          <strong>{counts.approved}</strong>
          <span>Approved</span>
        </article>

        <article className="admin-stat-card">
          <XCircle size={19} />
          <strong>{counts.rejected}</strong>
          <span>Rejected</span>
        </article>
      </section>

      <section className="admin-queue">
        <div className="admin-queue-heading">
          <div>
            <span className="companies-eyebrow">MODERATION</span>
            <h2>Submission queue</h2>
            <p>{filteredContributions.length} submissions</p>
          </div>
        </div>

        <div className="admin-controls">
          <label className="admin-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search company, role, or submission..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>

          <select
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            aria-label="Filter submissions by status"
          >
            {statusOptions.map((option) => (
              <option key={option} value={option}>
                {option === 'All submissions'
                  ? option
                  : statusLabels[option]}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-review-layout">
          <div className="admin-submission-list">

          {loadingSubmissions ? (
            <div className="admin-empty-state">
              <p>Loading submissions from Supabase...</p>
            </div>
          ) : loadError ? (
            <div className="admin-empty-state">
              <h3>Unable to load submissions</h3>
              <p>{loadError}</p>
            </div>
          ) : filteredContributions.length > 0 ? (

              filteredContributions.map((item) => (
                <button
                  type="button"
                  className={`admin-submission admin-submission-button ${
                    selectedId === item.id ? 'selected' : ''
                  }`}
                  key={item.id}
                  onClick={() => selectSubmission(item)}
                >
                  <div className="admin-submission-content">
                    <span className={`admin-status status-${item.status}`}>
                      {statusLabels[item.status] || item.status}
                    </span>

                    <h3>{item.title || 'Untitled submission'}</h3>

                    <p>
                      {item.companySlug} · {item.role || 'Role not provided'}
                    </p>

                    <span className="admin-submission-category">
                      {categoryLabels[item.category] || item.category}
                    </span>

                    {item.isDemo && (
                      <span className="admin-demo-tag">FICTIONAL DEMO</span>
                    )}
                  </div>

                  <ArrowUpRight size={17} />
                </button>
              ))
            ) : (
              <div className="admin-empty-state">
                <div className="admin-empty-icon">
                  <Inbox size={28} />
                </div>
                <h3>No matching submissions</h3>
                <p>Try changing your search or status filter.</p>
              </div>
            )}
          </div>

          <div className="admin-review-panel">
            {selectedSubmission ? (
              <>
                <div className="admin-review-heading">
                  <div>
                    <span className="companies-eyebrow">
                      SUBMISSION DETAILS
                    </span>
                    <h2>Review submission</h2>
                  </div>

                  <span className={`admin-status status-${selectedSubmission.status}`}>
                    {statusLabels[selectedSubmission.status]}
                  </span>
                </div>

                {selectedSubmission.isDemo && (
                  <div className="admin-review-demo">
                    FICTIONAL DEMO SUBMISSION — NOT A REAL CANDIDATE EXPERIENCE
                  </div>
                )}

                <h3 className="admin-review-title">
                  {selectedSubmission.title}
                </h3>

                <div className="admin-detail-grid">
                  <div>
                    <span>Company</span>
                    <strong>{selectedSubmission.companySlug}</strong>
                  </div>
                  <div>
                    <span>Role</span>
                    <strong>{selectedSubmission.role || 'Not provided'}</strong>
                  </div>
                  <div>
                    <span>Employment type</span>
                    <strong>{selectedSubmission.employmentType || 'Not provided'}</strong>
                  </div>
                  <div>
                    <span>Recruiting cycle</span>
                    <strong>{selectedSubmission.recruitingCycle || 'Not provided'}</strong>
                  </div>
                  <div>
                    <span>Category</span>
                    <strong>
                      {categoryLabels[selectedSubmission.category] || selectedSubmission.category}
                    </strong>
                  </div>
                  <div>
                    <span>Interview stage</span>
                    <strong>{selectedSubmission.interviewStage || 'Not provided'}</strong>
                  </div>

                  {selectedSubmission.category === 'recruiting-timeline' && (
                    <>
                      <div>
                        <span>Application opening date</span>
                        <strong>
                          {formatDate(selectedSubmission.applicationOpenDate)}
                        </strong>
                      </div>

                      <div>
                        <span>Application deadline</span>
                        <strong>
                          {formatDate(selectedSubmission.applicationDeadline)}
                        </strong>
                      </div>

                      <div>
                        <span>Recruiting event date</span>
                        <strong>
                          {formatDate(selectedSubmission.recruitingEventDate)}
                        </strong>
                      </div>
                    </>
                  )}

                  {selectedSubmission.category === 'interview-process' && (
                    <div>
                      <span>Interview format</span>
                      <strong>
                        {selectedSubmission.interviewFormat || 'Not provided'}
                      </strong>
                    </div>
                  )}


                  <div>
                    <span>Experience date</span>
                    <strong>{formatDate(selectedSubmission.experienceDate)}</strong>
                  </div>
                  <div>
                    <span>Submitted</span>
                    <strong>{formatDate(selectedSubmission.submittedAt)}</strong>
                  </div>
                  <div>
                    <span>Submission channel</span>
                    <strong>{selectedSubmission.submissionChannel || 'Not provided'}</strong>
                  </div>
                  <div>
                    <span>Source type</span>
                    <strong>{selectedSubmission.sourceType || 'Not provided'}</strong>
                  </div>
                </div>

                <div className="admin-review-section">
                  <span className="admin-review-label">ORIGINAL SUBMISSION</span>

                  <h4>{selectedSubmission.title || 'Untitled submission'}</h4>

                  <p>{selectedSubmission.content || 'No content provided.'}</p>
                </div>

                <div className="admin-review-section admin-publication-editor">
                  <span className="admin-review-label">PUBLICATION VERSION</span>

                  <p className="admin-editor-description">
                    Edit the wording for clarity and privacy. Preserve the contributor's
                    original meaning.
                  </p>

                  <label htmlFor="publication-title">
                    Publication title
                  </label>

                  <input
                    id="publication-title"
                    type="text"
                    value={publicationTitle}
                    onChange={(event) => setPublicationTitle(event.target.value)}
                    maxLength={160}
                  />

                  <label htmlFor="publication-content">
                    Publication content
                  </label>

                  <textarea
                    id="publication-content"
                    value={publicationContent}
                    onChange={(event) => setPublicationContent(event.target.value)}
                    rows={6}
                    maxLength={5000}
                  />

                  <span className="admin-editor-count">
                    {publicationContent.length}/5000 characters
                  </span>

                  <button
                    type="button"
                    className="admin-secondary-button"
                    onClick={savePublicationEdits}
                    disabled={selectedSubmission.status === 'approved'}
                  >
                    Save publication edits
                  </button>

                  {selectedSubmission.editedAt && (
                    <span className="admin-editor-saved">
                      Last edited: {formatDate(selectedSubmission.editedAt)}
                    </span>
                  )}
                </div>

                <div className="admin-review-section admin-publication-preview">
                  <div className="admin-preview-heading">
                    <div>
                      <span className="admin-review-label">LIVE PREVIEW</span>
                      <h3>How this will appear on the company profile</h3>
                    </div>
                    <span className="admin-preview-status">Preview</span>
                  </div>

                  <div className="admin-preview-card">
                    <div className="admin-preview-meta">
                      <span>
                        {selectedSubmission.sourceType === 'official'
                          ? 'Company-verified'
                          : selectedSubmission.sourceType === 'community'
                            ? 'Community insight'
                            : 'Candidate-reported'}
                      </span>

                      {selectedSubmission.role && (
                        <span>{selectedSubmission.role}</span>
                      )}
                    </div>

                    <h4>{publicationTitle || 'Untitled contribution'}</h4>

                    <p className="admin-preview-content">
                      {publicationContent || 'Your publication content will appear here.'}
                    </p>

                    {selectedSubmission.processDetails && (
                      <p className="admin-preview-content">
                        {selectedSubmission.processDetails}
                      </p>
                    )}

                    {selectedSubmission.interviewFormat && (
                      <p>
                        **Interview format:** {selectedSubmission.interviewFormat}
                      </p>
                    )}

                    {selectedSubmission.interviewStage && (
                      <p>
                        **Interview stage:** {selectedSubmission.interviewStage}
                      </p>
                    )}

                    {selectedSubmission.applicationOpenDate && (
                      <p>
                        **Application opens:** {selectedSubmission.applicationOpenDate}
                      </p>
                    )}

                    {selectedSubmission.applicationDeadline && (
                      <p>
                        **Application deadline:** {selectedSubmission.applicationDeadline}
                      </p>
                    )}

                    {selectedSubmission.recruitingEventDate && (
                      <p>
                        **Recruiting event:** {selectedSubmission.recruitingEventDate}
                      </p>
                    )}
                  </div>
                </div>        


                {selectedSubmission.category === 'interview-process' &&
                  selectedSubmission.processDetails && (
                    <div className="admin-review-section">
                      <span className="admin-review-label">
                        INTERVIEW PROCESS DETAILS
                      </span>
                      <p>{selectedSubmission.processDetails}</p>
                    </div>
                  )}

                <div className="admin-review-section">
                  <span className="admin-review-label">PUBLICATION & PRIVACY</span>
                  <div className="admin-privacy-row">
                    <span>Contributor consent</span>
                    <strong>
                      {selectedSubmission.contributorConsent ? 'Provided' : 'Not provided'}
                    </strong>
                  </div>
                  <div className="admin-privacy-row">
                    <span>Publish anonymously</span>
                    <strong>
                      {selectedSubmission.publishAnonymously ? 'Yes' : 'No'}
                    </strong>
                  </div>
                </div>

                <div className="admin-review-section">
                  <label
                    className="admin-review-label"
                    htmlFor="moderator-notes"
                  >
                    INTERNAL MODERATOR NOTES
                  </label>
                  <textarea
                    id="moderator-notes"
                    value={moderatorNotes}
                    onChange={(event) => setModeratorNotes(event.target.value)}
                    placeholder="Add notes for the moderation team..."
                    rows={3}
                  />
                  <button
                    type="button"
                    className="admin-secondary-button"
                    onClick={saveNotes}
                  >
                    Save notes
                  </button>
                </div>

                {selectedSubmission.status !== 'rejected' && (
                  <div className="admin-review-section">
                    <label
                      className="admin-review-label"
                      htmlFor="rejection-reason"
                    >
                      REJECTION REASON
                    </label>
                    <textarea
                      id="rejection-reason"
                      value={rejectionReason}
                      onChange={(event) => setRejectionReason(event.target.value)}
                      placeholder="Explain why this submission should not be published..."
                      rows={3}
                    />
                  </div>
                )}

                {selectedSubmission.rejectionReason && (
                  <div className="admin-review-section">
                    <span className="admin-review-label">RECORDED REJECTION REASON</span>
                    <p>{selectedSubmission.rejectionReason}</p>
                  </div>
                )}

                <div className="admin-review-actions">
                  {selectedSubmission.status !== 'in-review' && (
                    <button
                      type="button"
                      className="admin-secondary-button"
                      onClick={markInReview}
                    >
                      <Clock3 size={15} />
                      Mark in review
                    </button>
                  )}

                  <button
                    type="button"
                    className="admin-reject-button"
                    onClick={rejectSubmission}
                    disabled={selectedSubmission.status === 'rejected'}
                  >
                    <XCircle size={15} />
                    Reject
                  </button>

                  <button
                    type="button"
                    className="admin-approve-button"
                    onClick={approveSubmission}
                    disabled={selectedSubmission.status === 'approved'}
                  >
                    <CheckCircle2 size={15} />
                    Approve
                  </button>
                </div>

                {actionMessage && (
                  <p className="admin-action-message" role="status">
                    {actionMessage}
                  </p>
                )}
              </>
            ) : (
              <div className="admin-review-placeholder">
                <div className="admin-empty-icon">
                  <Inbox size={27} />
                </div>
                <h3>Select a submission</h3>
                <p>
                  Choose a submission from the queue to review its details
                  and make a moderation decision.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="admin-footer-note">
        <ShieldCheck size={16} />
        <span>
          Contributions remain private until reviewed and approved.
        </span>
      </div>
    </main>
  )
}

export default AdminContributions
