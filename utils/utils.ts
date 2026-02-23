import { RESEARCH_STATUS_LABELS, RESEARCH_TYPE_COLORS, RESEARCH_TYPE_LABELS, WORKFLOW_PHASE_BADGE_COLORS, WORKFLOW_PHASE_COLORS, WORKFLOW_PHASE_LABELS } from '#researchHubDashboard/config/constants';

export function getRelativeTime(date: Date | string | number): string {
  const now = new Date();
  const targetDate = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - targetDate.getTime()) / 1000);

  if (diffInSeconds < 5) {
    return 'Just now';
  }

  if (diffInSeconds < 60) {
    return 'A few seconds ago';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes === 1) {
    return '1 minute ago';
  }
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minutes ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours === 1) {
    return '1 hour ago';
  }
  if (diffInHours < 24) {
    return `${diffInHours} hours ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays === 1) {
    return '1 day ago';
  }
  if (diffInDays < 30) {
    return `${diffInDays} days ago`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths === 1) {
    return '1 month ago';
  }
  if (diffInMonths < 12) {
    return `${diffInMonths} months ago`;
  }

  const diffInYears = Math.floor(diffInMonths / 12);
  if (diffInYears === 1) {
    return '1 year ago';
  }
  return `${diffInYears} years ago`;
}

export function getWorkflowPhaseLabel(phase: string): string {
  return WORKFLOW_PHASE_LABELS[phase] || phase;
}

export function getWorkflowPhaseColor(phase: string): string {
  return WORKFLOW_PHASE_COLORS[phase] || 'var(--color-gray-400)';
}

export function getWorkflowPhaseBadgeColor(phase: string): 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'info' | 'gray' {
  return WORKFLOW_PHASE_BADGE_COLORS[phase] || 'gray';
}

export function getResearchTypeLabel(type: string): string {
  return RESEARCH_TYPE_LABELS[type] || type;
}

export function getResearchTypeColor(type: string): string {
  return RESEARCH_TYPE_COLORS[type] || 'var(--color-gray-400)';
}

export function getResearchStatusLabel(status: string): string {
  return RESEARCH_STATUS_LABELS[status] || status;
}
