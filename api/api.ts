import type {
  IGetAverageWorkflowDurationResponse,
  IGetListResponse,
  IGetOngoingResearchResponse,
  IGetRepositoryStatisticsResponse,
  IGetResearchDistributionResponse,
  IGetSummaryResponse,
  IGetTopCollaboratorsResponse,
  IGetTopRepositoriesResponse,
  IGetWorkflowDistributionResponse,
} from '#researchHubDashboard/config/types';
import type { FetchOptions } from 'ofetch';
import { API_ENDPOINTS } from '#researchHubDashboard/config/constants';

export * from '#researchHubDashboard/config/types';

export const getList: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetListResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetListResponse>(API_ENDPOINTS.LIST, {
    ...(options || {}),
    params,
    method: 'get',
  });
};

export const getSummary: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetSummaryResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetSummaryResponse>(API_ENDPOINTS.SUMMARY, {
    ...(options || {}),
    params,
    method: 'get',
  });
};

export const getResearchDistribution: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetResearchDistributionResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetResearchDistributionResponse>(API_ENDPOINTS.RESEARCH_DISTRIBUTION, {
    ...(options || {}),
    params,
    method: 'get',
  });
};

export const getWorkflowDistribution: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetWorkflowDistributionResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetWorkflowDistributionResponse>(API_ENDPOINTS.WORKFLOW_DISTRIBUTION, {
    ...(options || {}),
    params,
    method: 'get',
  });
};

export const getRepositoryStatistics: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetRepositoryStatisticsResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetRepositoryStatisticsResponse>(API_ENDPOINTS.REPOSITORY_STATISTICS, {
    ...(options || {}),
    params,
    method: 'get',
  });
};

export const getTopCollaborators: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetTopCollaboratorsResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetTopCollaboratorsResponse>(API_ENDPOINTS.TOP_COLLABORATORS, {
    ...(options || {}),
    params,
    method: 'get',
  });
};

export const getTopRepositories: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetTopRepositoriesResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetTopRepositoriesResponse>(API_ENDPOINTS.TOP_REPOSITORIES, {
    ...(options || {}),
    params,
    method: 'get',
  });
};

export const getOngoingResearch: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetOngoingResearchResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetOngoingResearchResponse>(API_ENDPOINTS.ONGOING_RESEARCH, {
    ...(options || {}),
    params,
    method: 'get',
  });
};

export const getAverageWorkflowDuration: (params: Record<string, any>, options?: FetchOptions) => Promise<IGetAverageWorkflowDurationResponse> = (params, options = {}) => {
  return useNuxtApp().$api<IGetAverageWorkflowDurationResponse>(API_ENDPOINTS.AVERAGE_WORKFLOW_DURATION, {
    ...(options || {}),
    params,
    method: 'get',
  });
};
