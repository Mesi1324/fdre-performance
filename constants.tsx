
import { KPI, KPICategory, Document, ActionPlan, Program, StudentOutcome, ABETCriterion, LegislativeBody } from './types';

export const INITIAL_KPIS: KPI[] = [
  {
    id: 'kpi-1',
    name: 'Completion Rate',
    category: KPICategory.ACADEMIC,
    definition: '% of cohort completing program within expected time',
    value: 78,
    target: 85,
    intlTarget: 92,
    abetTarget: 95,
    unit: '%',
    trend: 'up',
    frequency: 'Quarterly',
    lastUpdated: '2024-03-15'
  },
  {
    id: 'kpi-7',
    name: 'Senate Meeting Frequency',
    category: KPICategory.LEGISLATIVE,
    definition: 'Compliance with Art. 12.4 (Min 3 meetings/year)',
    value: 100,
    target: 100,
    intlTarget: 100,
    abetTarget: 100,
    unit: '%',
    trend: 'stable',
    frequency: 'Annual',
    lastUpdated: '2025-01-10'
  },
  {
    id: 'kpi-8',
    name: 'Training Load Compliance',
    category: KPICategory.LEGISLATIVE,
    definition: 'Adherence to Art. 72.2 (12 LEHs Full Load)',
    value: 85,
    target: 95,
    intlTarget: 100,
    abetTarget: 100,
    unit: '%',
    trend: 'up',
    frequency: 'Semester',
    lastUpdated: '2025-02-01'
  }
];

export const LEGISLATIVE_BODIES: LegislativeBody[] = [
  { id: 'lb-1', name: 'Institute Senate', role: 'Leading training body (Art 10)', meetingFrequency: 'Min 3/year', lastMeeting: '2025-01-20', complianceScore: 95 },
  { id: 'lb-2', name: 'QARC', role: 'Quality & Relevance (Art 18)', meetingFrequency: 'Bi-semester', lastMeeting: '2024-12-15', complianceScore: 88 },
  { id: 'lb-3', name: 'Training Commission', role: 'Internal Division Org (Art 32)', meetingFrequency: 'Monthly', lastMeeting: '2025-02-10', complianceScore: 92 },
  { id: 'lb-4', name: 'Managing Council', role: 'Strategic Advisory (Art 30)', meetingFrequency: 'Bi-monthly', lastMeeting: '2025-02-14', complianceScore: 100 }
];

export const ABET_STUDENT_OUTCOMES: StudentOutcome[] = [
  { 
    id: 'so-1', 
    code: 'SO 1', 
    description: 'An ability to identify, formulate, and solve complex engineering problems by applying principles of engineering, science, and mathematics.', 
    attainment: 72, 
    target: 80,
    history: [{ date: '2024-06', value: 65, assessmentMethod: 'Project' }, { date: '2024-12', value: 72, assessmentMethod: 'Exam' }]
  },
  { 
    id: 'so-2', 
    code: 'SO 2', 
    description: 'An ability to apply engineering design to produce solutions that meet specified needs with consideration of public health, safety, and welfare.', 
    attainment: 85, 
    target: 80,
    history: [{ date: '2024-12', value: 85, assessmentMethod: 'Capstone' }]
  }
];

export const ABET_COMPREHENSIVE_CRITERIA: ABETCriterion[] = [
  { 
    id: 1, name: 'Students', description: 'Student performance evaluation and monitoring.', progress: 85,
    subCriteria: [
      { id: '1.1', title: 'Performance', description: 'Monitoring student progress to foster success.', status: 'Compliant', evidenceCount: 12 },
      { id: '1.2', title: 'Advising', description: 'Curricular and career advising implementation.', status: 'Compliant', evidenceCount: 8 }
    ]
  },
  { 
    id: 2, name: 'Program Educational Objectives', description: 'Alignment with Institutional mission and stakeholders.', progress: 90,
    subCriteria: [
      { id: '2.1', title: 'Mission Alignment', description: 'Consistency with Ethiopian TVET Policy 2023.', status: 'Compliant', evidenceCount: 5 }
    ]
  },
  { 
    id: 3, name: 'Student Outcomes', description: 'Documented SOs as per ABET specifications.', progress: 75,
    subCriteria: [
      { id: '3.1', title: 'Attainment Tracking', description: 'Direct and indirect assessment methods.', status: 'Concern', evidenceCount: 20 }
    ]
  },
  { 
    id: 4, name: 'Continuous Improvement', description: 'Closing the Loop (Criterion 4).', progress: 45,
    subCriteria: [
      { id: '4.1', title: 'Assessment Results', description: 'Evidence of systematic improvement based on data.', status: 'Weakness', evidenceCount: 3 }
    ]
  },
  { id: 5, name: 'Curriculum', description: 'Broad education and engineering topics.', progress: 88, subCriteria: [] },
  { id: 6, name: 'Faculty', description: 'Faculty competencies and load tracking.', progress: 80, subCriteria: [] },
  { id: 7, name: 'Facilities', description: 'Library and technical infrastructure.', progress: 92, subCriteria: [] },
  { id: 8, name: 'Institutional Support', description: 'Leadership and resource adequacy.', progress: 95, subCriteria: [] }
];

export const INITIAL_DOCUMENTS: Document[] = [
  {
    id: 'doc-leg-1',
    name: 'FDRE TVTI Senate Legislation 2025.pdf',
    type: 'pdf',
    category: 'Legislation',
    uploadDate: '2025-03-01',
    status: 'Approved',
    tags: ['Senate', 'Governance', 'Policy-2025']
  }
];

// Fix for missing INITIAL_ACTION_PLANS required by App.tsx
export const INITIAL_ACTION_PLANS: ActionPlan[] = [
  {
    id: 'ap-1',
    title: 'Training Load Audit',
    stage: 'Check',
    owner: 'Dr. Solomon K.',
    deadline: '2025-03-30',
    status: 'In Progress',
    description: 'Verifying LEH compliance with Article 72.2 for Semester II.'
  },
  {
    id: 'ap-2',
    title: 'ISO 21001 Gap Analysis',
    stage: 'Plan',
    owner: 'Quality Office',
    deadline: '2025-04-15',
    status: 'Pending',
    description: 'Internal audit of Clause 8.2 (Design and development of educational products).'
  },
  {
    id: 'ap-3',
    title: 'ABET SO-1 Corrective Action',
    stage: 'Do',
    owner: 'Engineering Dept',
    deadline: '2025-03-25',
    status: 'Completed',
    description: 'Implemented project-based assessment for SO-1 logic circuits.'
  }
];

export const INITIAL_PROGRAMS: Program[] = [
  { id: 'p-1', name: 'Manufacturing Engineering', code: 'ME-01', enrolled: 120, passRate: 92, readinessScore: 95, intlReadinessScore: 82, abetReadinessScore: 78, accreditationStatus: 'Compliant' }
];
