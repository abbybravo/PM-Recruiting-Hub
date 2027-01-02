import { useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react'
import { companies } from '../data/companies'
import './ContributionForm.css'
import { supabase } from '../lib/supabaseClient'
import { Turnstile } from '@marsidev/react-turnstile'


const categories = [
  { value: 'recruiting-timeline', label: 'Recruiting timeline' },
  { value: 'interview-process', label: 'Interview process' },
  { value: 'interview-question', label: 'Interview question' },
  { value: 'preparation-advice', label: 'Preparation advice' },
]

const initialForm = {
  companySlug: '',
  role: '',
  employmentType: '',
  recruitingCycle: '',
  category: '',
  interviewStage: '',
  experienceDate: '',
  title: '',
  content: '',
  sourceType: 'candidate-reported',
  contributorConsent: false,
  publishAnonymously: true,
  applicationOpenDate: '',
  applicationDeadline: '',
  recruitingEventDate: '',
  interviewFormat: '',
  processDetails: '',
}

function ContributionForm() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const submissionInProgress = useRef(false)
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileKey, setTurnstileKey] = useState(0)

  const selectedCompany = companies.find(
    (company) => company.slug === form.companySlug,
  )

  function updateField(event) {
    const { name, value, type, checked } = event.target

    setForm((current) => {
      const updatedForm = {
        ...current,
        [name]: type === 'checkbox' ? checked : value,
      }

      if (name === 'category') {
        updatedForm.interviewStage = ''
        updatedForm.applicationOpenDate = ''
        updatedForm.applicationDeadline = ''
        updatedForm.recruitingEventDate = ''
        updatedForm.interviewFormat = ''
        updatedForm.processDetails = ''
      }

      return updatedForm
    })
  }

  
  async function handleSubmit(event) {
    event.preventDefault()

    if (!turnstileToken) {
      setError('Please complete the bot verification before submitting.')
      return
    }

    if (submissionInProgress.current) return

    setError('')
    const trimmedTitle = form.title.trim()
    const trimmedContent = form.content.trim()
    const trimmedRole = form.role.trim()

    if (!trimmedRole || !trimmedTitle || !trimmedContent) {
      setError('Please complete all required fields.')
      return
    }

    if (trimmedTitle.length < 5) {
      setError('Your title must be at least 5 characters.')
      return
    }

    if (trimmedContent.length < 30) {
      setError('Please provide at least 30 characters of detail.')
      return
    }

    if (!form.contributorConsent) {
      setError('Please confirm your consent before submitting.')
      return
    }

    submissionInProgress.current = true
    setSubmitting(true)

    const submission = {
      company_slug: form.companySlug,
      role: trimmedRole,
      employment_type: form.employmentType,
      recruiting_cycle: form.recruitingCycle || null,
      category: form.category,
      interview_stage: form.interviewStage || null,
      experience_date: form.experienceDate || null,
      title: trimmedTitle,
      content: trimmedContent,
      source_type: form.sourceType,
      contributor_consent: form.contributorConsent,
      publish_anonymously: form.publishAnonymously,
      application_open_date: form.applicationOpenDate || null,
      application_deadline: form.applicationDeadline || null,
      recruiting_event_date: form.recruitingEventDate || null,
      interview_format: form.interviewFormat || null,
      process_details: form.processDetails || null,
    }

    try {
      const { data, error: submissionError } = await supabase.functions.invoke(
        'submit-contribution',
        {
          body: {
            token: turnstileToken,
            submission,
          },
        },
      )

      if (submissionError || data?.error || !data?.success) {
        setError(
          data?.error ||
          submissionError?.message ||
          'Could not submit your contribution. Please try again.'
        )
        setTurnstileToken('')
        setTurnstileKey((current) => current + 1)
        return
      }

      if (submissionError) {
        console.error('Contribution submission failed:', submissionError)
        setError(
          'Your contribution could not be submitted. Please try again.',
        )
        return
      }

      setSubmitted(true)
    } catch (err) {
      console.error('Unexpected submission error:', err)
      setError('Something went wrong. Please try again.')
    } finally {
      submissionInProgress.current = false
      setSubmitting(false)
    }
  }


  if (submitted) {
    return (
      <main className="contribution-page">
        <div className="contribution-success">
          <div className="contribution-success-icon">
            <CheckCircle2 size={34} />
          </div>

          <span className="companies-eyebrow">
            CONTRIBUTION RECEIVED
          </span>

          <h1>
            Thanks for
            <br />
            <span>paying it forward.</span>
          </h1>

          <p>
            Your contribution has been successfully submitted to PMRH.
            It is now pending review and will not appear publicly
            unless it is reviewed and approved.
          </p>

          <a href="/" className="contribution-primary-link">
            Back to PMRH <ArrowRight size={17} />
          </a>
        </div>
      </main>
    )
  }

  return (
    <main className="contribution-page">
      <div className="contribution-topline">
        <a href="/" className="contribution-back-link">
          <ArrowLeft size={15} />
          Back to PMRH
        </a>

        <span>COMMUNITY CONTRIBUTIONS</span>
      </div>

      <section className="contribution-hero">
        <div className="companies-eyebrow">
          <span className="companies-eyebrow-line" />
          GIVE BACK TO THE COMMUNITY
        </div>

        <h1>
          Your experience
          <br />
          <span>can move someone forward.</span>
        </h1>

        <p>
          Share what you've learned about recruiting, interviews,
          and building a career in product. Your insights could
          help someone navigate their next opportunity.
        </p>
      </section>

      <form className="contribution-form" onSubmit={handleSubmit}>
        <section className="contribution-form-section">
          <div className="contribution-section-heading">
            <span>01 / 03</span>
            <h2>Company & role</h2>
            <p>
              Tell us which company and opportunity your contribution
              is about.
            </p>
          </div>

          <div className="contribution-fields">
            <label className="contribution-field">
              <span>Company *</span>
              <select
                name="companySlug"
                value={form.companySlug}
                onChange={updateField}
                required
              >
                <option value="">Select a company</option>
                {companies.map((company) => (
                  <option key={company.slug} value={company.slug}>
                    {company.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="contribution-field">
              <span>Role or position *</span>
              <input
                name="role"
                value={form.role}
                onChange={updateField}
                placeholder="e.g. Product Management Intern"
                required
              />
            </label>

            <label className="contribution-field">
              <span>Employment type *</span>
              <select
                name="employmentType"
                value={form.employmentType}
                onChange={updateField}
                required
              >
                <option value="">Select employment type</option>
                <option value="Internship">Internship</option>
                <option value="Co-op">Co-op</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label className="contribution-field">
              <span>Recruiting cycle</span>
              <input
                name="recruitingCycle"
                value={form.recruitingCycle}
                onChange={updateField}
                placeholder="e.g. Summer 2027"
              />
            </label>
          </div>
        </section>

        <section className="contribution-form-section">
          <div className="contribution-section-heading">
            <span>02 / 03</span>
            <h2>What would you like to share?</h2>
            <p>
              Choose the type of information and provide enough detail
              to make it useful to someone else.
            </p>
          </div>

          <div className="contribution-fields">
            <label className="contribution-field">
              <span>Contribution type *</span>
              <select
                name="category"
                value={form.category}
                onChange={updateField}
                required
              >
                <option value="">Select a contribution type</option>
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </label>

            
            {form.category === 'recruiting-timeline' && (
              <>
                <label className="contribution-field">
                  <span>Application opening date</span>
                  <input
                    type="date"
                    name="applicationOpenDate"
                    value={form.applicationOpenDate}
                    onChange={updateField}
                  />
                </label>

                <label className="contribution-field">
                  <span>Application deadline</span>
                  <input
                    type="date"
                    name="applicationDeadline"
                    value={form.applicationDeadline}
                    onChange={updateField}
                  />
                </label>

                <label className="contribution-field">
                  <span>Recruiting event date (if applicable)</span>
                  <input
                    type="date"
                    name="recruitingEventDate"
                    value={form.recruitingEventDate}
                    onChange={updateField}
                  />
                </label>
              </>
            )}

            {(form.category === 'interview-question' ||
              form.category === 'interview-process') && (
              <>
                <label className="contribution-field">
                  <span>Interview stage</span>
                  <select
                    name="interviewStage"
                    value={form.interviewStage}
                    onChange={updateField}
                  >
                    <option value="">Select a stage</option>
                    <option value="Recruiter screen">Recruiter screen</option>
                    <option value="Hiring manager">Hiring manager</option>
                    <option value="Technical interview">Technical interview</option>
                    <option value="Behavioral interview">Behavioral interview</option>
                    <option value="Final round">Final round</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                {form.category === 'interview-process' && (
                  <label className="contribution-field">
                    <span>Interview format</span>
                    <select
                      name="interviewFormat"
                      value={form.interviewFormat}
                      onChange={updateField}
                    >
                      <option value="">Select a format</option>
                      <option value="Phone">Phone</option>
                      <option value="Video">Video</option>
                      <option value="In-person">In-person</option>
                      <option value="Take-home assignment">Take-home assignment</option>
                      <option value="Other">Other</option>
                    </select>
                  </label>
                )}
              </>
            )}

            {form.category === 'preparation-advice' && (
              <div className="contribution-category-hint">
                <strong>Sharing preparation advice?</strong>
                <p>
                  Focus on practical strategies, skills, resources, or
                  recurring themes that could help another candidate prepare.
                </p>
              </div>
            )}


            <label className="contribution-field">
              <span>When did this experience happen?</span>
              <input
                type="date"
                name="experienceDate"
                value={form.experienceDate}
                onChange={updateField}
              />
            </label>

            <label className="contribution-field">
              <span>Information source *</span>
              <select
                name="sourceType"
                value={form.sourceType}
                onChange={updateField}
                required
              >
                <option value="candidate-reported">
                  My own candidate experience
                </option>
                <option value="community">
                  General community insight or advice
                </option>
              </select>
            </label>

            {form.category === 'interview-process' && (
            <label className="contribution-field contribution-field-full">
              <span>Describe the interview process</span>
              <textarea
                name="processDetails"
                value={form.processDetails}
                onChange={updateField}
                placeholder="Describe the stages, format, sequence, or anything else candidates should know..."
                rows={4}
              />
            </label>
          )}

            <label className="contribution-field contribution-field-full">
              <span>Submission title *</span>
              <input
                name="title"
                value={form.title}
                onChange={updateField}
                placeholder="Give your contribution a clear title"
                maxLength={120}
                required
              />
            </label>

            <label className="contribution-field contribution-field-full">
              <span>Your contribution *</span>
              <textarea
                name="content"
                value={form.content}
                onChange={updateField}
                placeholder="Share the question, experience, advice, or information you think would help someone else..."
                rows={7}
                required
              />
              <small>
                Be specific and avoid sharing confidential information
                or another person's personal details.
              </small>
            </label>
          </div>
        </section>

        <section className="contribution-form-section">
          <div className="contribution-section-heading">
            <span>03 / 03</span>
            <h2>Privacy & consent</h2>
            <p>
              Choose how your contribution may be shared if it is
              approved by the PMRH moderation team.
            </p>
          </div>

          <label className="contribution-checkbox">
            <input
              type="checkbox"
              name="publishAnonymously"
              checked={form.publishAnonymously}
              onChange={updateField}
            />
            <span>
              <strong>Publish my contribution anonymously</strong>
              <small>
                Your name will not be displayed alongside the
                contribution.
              </small>
            </span>
          </label>

          <label className="contribution-checkbox contribution-consent">
            <input
              type="checkbox"
              name="contributorConsent"
              checked={form.contributorConsent}
              onChange={updateField}
              required
            />
            <span>
              <strong>I consent to publication if approved. *</strong>
              <small>
                I confirm this contribution is accurate to the best
                of my knowledge and authorize PMRH to review and
                publish it in accordance with my anonymity choice.
              </small>
            </span>
          </label>
        </section>

        <div className="contribution-privacy-note">
          <ShieldCheck size={19} />
          <p>
            Every contribution is reviewed before publication.
            Candidate experiences are labeled as candidate-reported,
            not official company information.
          </p>
        </div>

        <div className="contribution-turnstile">
          <Turnstile
            key={turnstileKey}
            siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
            onSuccess={(token) => setTurnstileToken(token)}
            onExpire={() => setTurnstileToken('')}
            onError={() => setTurnstileToken('')}
          />
        </div>

        {error && (
          <p className="contribution-error" role="alert">
            {error}
          </p>
        )}

        <div className="contribution-submit-row">
          <span>* Required fields</span>
          <button
            type="submit"
            className="contribution-submit-button"
            disabled={submitting || !turnstileToken}
          >
            {submitting ? 'Submitting...' : 'Submit contribution'}
            {!submitting && <ArrowRight size={17} />}
          </button>
        </div>
      </form>
    </main>
  )
}

export default ContributionForm
