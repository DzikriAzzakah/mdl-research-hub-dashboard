export const REMOTE_FEAT_FLAG_KEY = 'research_hub_dashboard';

export const API_ENDPOINTS = {
  LIST: '/v3/list',
  SUMMARY: '/amd-research/dashboard/summary',
  RESEARCH_DISTRIBUTION: '/amd-research/dashboard/research-distribution',
  WORKFLOW_DISTRIBUTION: '/amd-research/dashboard/workflow-distribution',
  REPOSITORY_STATISTICS: '/amd-research/dashboard/repository-statistics',
  TOP_COLLABORATORS: '/amd-research/dashboard/top-collaborators',
  TOP_REPOSITORIES: '/amd-research/dashboard/top-repositories',
  ONGOING_RESEARCH: '/amd-research/dashboard/ongoing-research',
  AVERAGE_WORKFLOW_DURATION: '/amd-research/dashboard/average-workflow-duration',
} as const;

export const QUERY_KEYS = {
  SUMMARY: 'research-hub-summary',
  RESEARCH_DISTRIBUTION: 'research-hub-research-distribution',
  WORKFLOW_DISTRIBUTION: 'research-hub-workflow-distribution',
  REPOSITORY_STATISTICS: 'research-hub-repository-statistics',
  TOP_COLLABORATORS: 'research-hub-top-collaborators',
  TOP_REPOSITORIES: 'research-hub-top-repositories',
  ONGOING_RESEARCH: 'research-hub-ongoing-research',
  AVERAGE_WORKFLOW_DURATION: 'research-hub-average-workflow-duration',
} as const;

export const RESEARCH_TYPE = {
  PRODUCT_MANAGEMENT: 'product_management',
  NON_PRODUCT_MANAGEMENT: 'non_product_management',
} as const;

export const RESEARCH_TYPE_LABELS: Record<string, string> = {
  [RESEARCH_TYPE.PRODUCT_MANAGEMENT]: 'Product Management',
  [RESEARCH_TYPE.NON_PRODUCT_MANAGEMENT]: 'Non Product Management',
};

export const RESEARCH_TYPE_COLORS: Record<string, string> = {
  [RESEARCH_TYPE.PRODUCT_MANAGEMENT]: 'var(--color-primary-400)',
  [RESEARCH_TYPE.NON_PRODUCT_MANAGEMENT]: 'var(--color-primary-500)',
};

export const RESEARCH_STATUS = {
  DRAFT: 'draft',
  REVIEW_SPONSOR: 'review_sponsor',
  APPROVAL_RM: 'approval_rm',
  ONGOING: 'ongoing',
  HANDOVER: 'handover',
  REPOSITORY: 'repository',
} as const;

export const RESEARCH_STATUS_LABELS: Record<string, string> = {
  [RESEARCH_STATUS.DRAFT]: 'Draft',
  [RESEARCH_STATUS.REVIEW_SPONSOR]: 'Review Sponsor',
  [RESEARCH_STATUS.APPROVAL_RM]: 'Approval RM',
  [RESEARCH_STATUS.ONGOING]: 'Ongoing',
  [RESEARCH_STATUS.HANDOVER]: 'Handover',
  [RESEARCH_STATUS.REPOSITORY]: 'Repository',
};

export const WORKFLOW_PHASES = {
  DEFINE: 'define',
  DESIGN: 'design',
  DEVELOP: 'develop',
  DEPLOY: 'deploy',
  DELIVERY: 'delivery',
} as const;

export const WORKFLOW_PHASE_LABELS: Record<string, string> = {
  [WORKFLOW_PHASES.DEFINE]: 'Define',
  [WORKFLOW_PHASES.DESIGN]: 'Design',
  [WORKFLOW_PHASES.DEVELOP]: 'Develop',
  [WORKFLOW_PHASES.DEPLOY]: 'Deploy',
  [WORKFLOW_PHASES.DELIVERY]: 'Delivery',
};

export const WORKFLOW_PHASE_COLORS: Record<string, string> = {
  [WORKFLOW_PHASES.DEFINE]: 'var(--color-primary-400)',
  [WORKFLOW_PHASES.DESIGN]: 'var(--color-primary-500)',
  [WORKFLOW_PHASES.DEVELOP]: 'var(--color-primary-600)',
  [WORKFLOW_PHASES.DEPLOY]: 'var(--color-primary-700)',
  [WORKFLOW_PHASES.DELIVERY]: 'var(--color-primary-800)',
};

export const WORKFLOW_PHASE_BADGE_COLORS: Record<string, 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info'> = {
  [WORKFLOW_PHASES.DEFINE]: 'primary',
  [WORKFLOW_PHASES.DESIGN]: 'info',
  [WORKFLOW_PHASES.DEVELOP]: 'secondary',
  [WORKFLOW_PHASES.DEPLOY]: 'warning',
  [WORKFLOW_PHASES.DELIVERY]: 'success',
};

export const QUARTER_MONTHS_MAP: Record<number, number[]> = {
  1: [1, 2, 3], // Q1: January, February, March
  2: [4, 5, 6], // Q2: April, May, June
  3: [7, 8, 9], // Q3: July, August, September
  4: [10, 11, 12], // Q4: October, November, December
};

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const YEAR_START = 2025;

export const MAX_CONTRIBUTORS_DISPLAY = 5;

export const DEFAULT_PER_PAGE = 10;
