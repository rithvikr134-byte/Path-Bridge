export type PageId =
  | 'home'
  | 'youth-dashboard'
  | 'early-signal'
  | 'opportunities'
  | 'services'
  | 'support-request'
  | 'referrals';

export type ViewMode = 'youth' | 'adviser';

export type GoalCategory = 'Education' | 'Skills' | 'Employment' | 'Wellbeing';

export interface GoalMilestone {
  id: string;
  label: string;
  done: boolean;
}

export interface Goal {
  id: string;
  title: string;
  category: GoalCategory;
  targetDate: string;
  milestones: GoalMilestone[];
}

export type OpportunityCategory = 'Education' | 'Skill Training' | 'Internship' | 'Job';
export type OpportunityMode = 'Online' | 'Hybrid' | 'In-person';

export interface Opportunity {
  id: string;
  title: string;
  organisation: string;
  category: OpportunityCategory;
  mode: OpportunityMode;
  location: string;
  duration: string;
  deadline: string;
  compensation: string;
  matchScore: number;
  tags: string[];
  description: string;
  requirements: string[];
}

export type ServiceCategory =
  | 'Career Guidance'
  | 'Mental Health'
  | 'Financial Aid'
  | 'Education Access'
  | 'Digital Skills'
  | 'Housing & Basics';

export interface SupportService {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  phone: string;
  email: string;
  hours: string;
  location: string;
  freeService: boolean;
  languages: string[];
  availability: string;
}

export type RiskLevel = 'High' | 'Medium' | 'Low';
export type SignalStatus = 'Needs Outreach' | 'Contacted' | 'In Support' | 'Stable';

export interface EarlySignalYouth {
  id: string;
  name: string;
  age: number;
  area: string;
  currentPath: string;
  riskLevel: RiskLevel;
  riskScore: number;
  attendanceRate: number;
  lastCheckInDays: number;
  signals: string[];
  assignedAdviser: string;
  status: SignalStatus;
  lastAction: string;
  notes: string;
}

export type UrgencyLevel = 'Low' | 'Normal' | 'Urgent';
export type RequestTopic =
  | 'Career Advice'
  | 'Education & Courses'
  | 'Skills & Training'
  | 'Financial Support'
  | 'Mental Wellbeing'
  | 'General Help';

export interface SupportRequest {
  id: string;
  youngPersonName: string;
  contact: string;
  topic: RequestTopic;
  urgency: UrgencyLevel;
  preferredChannel: 'Email' | 'Phone' | 'WhatsApp / SMS' | 'In-person';
  preferredService: string;
  message: string;
  submittedAt: string;
  status: 'New' | 'Reviewed' | 'Converted to Referral';
}

export type ReferralStatus =
  | 'Submitted'
  | 'In Review'
  | 'Referred'
  | 'In Progress'
  | 'Completed';

export interface FollowUpNote {
  id: string;
  date: string;
  author: string;
  text: string;
}

export interface Referral {
  id: string;
  youngPersonName: string;
  serviceName: string;
  category: string;
  adviser: string;
  reason: string;
  priority: UrgencyLevel;
  status: ReferralStatus;
  createdAt: string;
  nextFollowUp: string;
  progress: number;
  notes: FollowUpNote[];
}

export interface UserProfile {
  name: string;
  age: number;
  location: string;
  stage: string;
  streakDays: number;
  adviserName: string;
  viewMode: ViewMode;
}

export interface WeeklyActivityPoint {
  day: string;
  learning: number;
  applications: number;
}

export interface PathBridgeState {
  profile: UserProfile;
  goals: Goal[];
  savedOpportunityIds: string[];
  appliedOpportunityIds: string[];
  earlySignals: EarlySignalYouth[];
  supportRequests: SupportRequest[];
  referrals: Referral[];
}

export interface ReferralPrefill {
  youngPersonName?: string;
  serviceName?: string;
  category?: string;
  reason?: string;
  priority?: UrgencyLevel;
}

export interface SupportPrefill {
  preferredService?: string;
  topic?: RequestTopic;
  message?: string;
}
