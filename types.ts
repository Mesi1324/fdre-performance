
export enum KPICategory {
  ACADEMIC = 'Academic',
  EMPLOYABILITY = 'Employability',
  QUALITY = 'Quality',
  TRAINER = 'Trainer',
  FACILITIES = 'Facilities',
  STAKEHOLDER = 'Stakeholder',
  FINANCIAL = 'Financial',
  LEGISLATIVE = 'Legislative Compliance',
  ALL = 'All Categories'
}

export enum AccreditationFramework {
  NATIONAL = 'National (ETA)',
  INTERNATIONAL = 'International (ISO 21001)',
  ABET = 'ABET (Engineering/Tech)'
}

export interface KPI {
  id: string;
  name: string;
  category: KPICategory;
  definition: string;
  value: number;
  target: number;
  intlTarget: number;
  abetTarget: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  frequency: string;
  lastUpdated: string;
}

export interface AttainmentRecord {
  date: string;
  value: number;
  assessmentMethod: string;
}

export interface StudentOutcome {
  id: string;
  code: string;
  description: string;
  attainment: number;
  target: number;
  history: AttainmentRecord[];
}

export interface ABETSubCriterion {
  id: string;
  title: string;
  description: string;
  status: 'Compliant' | 'Concern' | 'Weakness' | 'Deficiency';
  evidenceCount: number;
  improvementLog?: string[]; // Log for PDCA cycles per criterion
}

export interface ABETCriterion {
  id: number;
  name: string;
  description: string;
  progress: number;
  subCriteria: ABETSubCriterion[];
}

export interface LegislativeBody {
  id: string;
  name: string; // e.g., "Institute Senate", "QARC", "Division Council"
  role: string;
  meetingFrequency: string;
  lastMeeting: string;
  complianceScore: number;
}

export interface AIInsight {
  summary: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  concerns: string[];
  actions: string[];
  accreditationGap: string;
  abetReadiness: string;
  legislativeCheck: string; // New: Cross-check with Senate Legislation
}

export interface Document {
  id: string;
  name: string;
  type: string;
  category: 'Policy' | 'Curriculum' | 'Evidence' | 'Report' | 'Legislation';
  uploadDate: string;
  status: 'Draft' | 'Approved' | 'Review Required';
  tags: string[];
}

export interface ActionPlan {
  id: string;
  title: string;
  stage: 'Plan' | 'Do' | 'Check' | 'Act';
  owner: string;
  deadline: string;
  status: 'Pending' | 'In Progress' | 'Completed';
  description: string;
}

export interface Program {
  id: string;
  name: string;
  code: string;
  enrolled: number;
  passRate: number;
  readinessScore: number;
  intlReadinessScore: number;
  abetReadinessScore: number;
  accreditationStatus: 'Compliant' | 'Partial' | 'Non-Compliant';
}
