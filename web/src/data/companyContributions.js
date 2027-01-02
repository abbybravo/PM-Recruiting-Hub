
/*
 * PMRH community contributions.
 * Future storage: Supabase.
 *
 * The records below are fictional demo submissions for UI testing.
 * They must never be treated as real candidate experiences or published.
 */

export const companyContributions = [
  {
    id: 'demo-apple-001',
    isDemo: true,
    companySlug: 'apple',
    role: 'Product Design Engineering Program Manager Intern',
    employmentType: 'Internship',
    recruitingCycle: 'Spring 2027',
    category: 'interview-question',
    interviewStage: 'Final round',
    title: '[DEMO] Cross-functional collaboration question',
    content:
      'Fictional example: Describe a time you had to coordinate work across multiple teams with competing priorities. How did you keep the project moving?',
    experienceDate: '2026-12',
    sourceType: 'candidate-reported',
    submissionChannel: 'website',
    status: 'pending',
    submittedAt: '2026-12-28T14:30:00Z',
    reviewedAt: null,
    reviewedBy: null,
    moderatorNotes: '',
    rejectionReason: '',
    contributorConsent: true,
    publishAnonymously: true,
  },
  {
    id: 'demo-apple-002',
    isDemo: true,
    companySlug: 'apple',
    role: 'Technical Program Manager Intern',
    employmentType: 'Internship',
    recruitingCycle: 'Summer 2027',
    category: 'interview-process',
    interviewStage: 'Technical interview',
    title: '[DEMO] Example technical interview experience',
    content:
      'Fictional example: A candidate describes discussing a hypothetical technical project, identifying dependencies, and explaining how they would manage risks across engineering teams.',
    experienceDate: '2026-11',
    sourceType: 'candidate-reported',
    submissionChannel: 'discord',
    status: 'in-review',
    submittedAt: '2026-12-27T10:15:00Z',
    reviewedAt: null,
    reviewedBy: null,
    moderatorNotes: 'Demo record: review the clarity and categorization.',
    rejectionReason: '',
    contributorConsent: true,
    publishAnonymously: true,
  },
  {
    id: 'demo-apple-003',
    isDemo: true,
    companySlug: 'apple',
    role: 'Engineering Program Manager Intern',
    employmentType: 'Internship',
    recruitingCycle: 'Fall 2027',
    category: 'preparation-advice',
    interviewStage: 'General preparation',
    title: '[DEMO] Preparing for program management interviews',
    content:
      'Fictional example: Practice explaining how you organize a project, communicate blockers, prioritize competing deadlines, and work with technical stakeholders.',
    experienceDate: '2026-12',
    sourceType: 'community',
    submissionChannel: 'website',
    status: 'pending',
    submittedAt: '2026-12-29T16:45:00Z',
    reviewedAt: null,
    reviewedBy: null,
    moderatorNotes: '',
    rejectionReason: '',
    contributorConsent: true,
    publishAnonymously: true,
  },
]

export const contributionStatuses = [
  'pending',
  'in-review',
  'approved',
  'rejected',
]

export const contributionCategories = [
  'recruiting-timeline',
  'interview-process',
  'interview-question',
  'preparation-advice',
]
