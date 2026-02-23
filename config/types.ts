export type TGrowthStatus = 'increased' | 'decreased';

export type TWorkflowStep = 'define' | 'design' | 'develop' | 'deploy' | 'delivery';

export interface IGetListData {
  id?: number | string;
  title?: string;
}

export interface IGetSummaryData {
  contents: {
    total_research: number;
    total_research_growth_percentage: number;
    total_research_growth_status: TGrowthStatus;
    total_draft: number;
    total_draft_growth_percentage: number;
    total_draft_growth_status: TGrowthStatus;
    total_ongoing: number;
    total_ongoing_growth_percentage: number;
    total_ongoing_growth_status: TGrowthStatus;
    total_completed: number;
    total_completed_growth_percentage: number;
    total_completed_growth_status: TGrowthStatus;
  };
}

export interface IResearchDistributionByType {
  product_management: number;
  non_product_management: number;
}

export interface IGetResearchDistributionData {
  contents: {
    draft: IResearchDistributionByType;
    on_review_sponsor: IResearchDistributionByType;
    approval_rm: IResearchDistributionByType;
    ongoing: IResearchDistributionByType;
    handover: IResearchDistributionByType;
    repository: IResearchDistributionByType;
  };
}

export interface IWorkflowPhaseData {
  count: number;
  percentage: number;
}

export interface IGetWorkflowDistributionData {
  contents: {
    define: IWorkflowPhaseData;
    design: IWorkflowPhaseData;
    develop: IWorkflowPhaseData;
    deploy: IWorkflowPhaseData;
    delivery: IWorkflowPhaseData;
  };
}

export interface IInteractionPerDate {
  date: string;
  likes: number;
  dislikes: number;
  comments: number;
  bookmarks: number;
  shares: number;
  reports: number;
  total_interactions: number;
}

export interface IGetRepositoryStatisticsData {
  contents: {
    total_views: number;
    total_views_growth_percentage: number;
    total_views_growth_status: TGrowthStatus;
    total_collaborators: number;
    total_collaborator_growth_percentage: number;
    total_collaborator_growth_status: TGrowthStatus;
    total_interactions: number;
    total_interaction_growth_percentage: number;
    total_interaction_growth_status: TGrowthStatus;
    total_engagement_in_percent: number;
    total_engagement_growth_percentage_in_percent: number;
    total_engagement_growth_status: TGrowthStatus;
    interaction_per_date: IInteractionPerDate[];
  };
}

export interface IGetTopCollaboratorsData {
  full_name: string;
  nik: string | null;
  email: string;
  avatar: string;
  repository_count: number;
}

export interface IGetTopRepositoriesData {
  title: string;
  view_count: number;
}

export interface IGetOngoingResearchContributor {
  full_name: string;
  picture: string;
}

export interface IGetOngoingResearchData {
  id: number;
  title: string;
  current_step: TWorkflowStep;
  duration_days: number;
  contributors: IGetOngoingResearchContributor[];
}

export interface IGetAverageWorkflowDurationData {
  contents: {
    define_in_days: number;
    design_in_days: number;
    develop_in_days: number;
    deploy_in_days: number;
    delivery_in_days: number;
  };
}

export type IGetListResponse = TResponseGeneralPaginated<IGetListData>;
export type IGetSummaryResponse = IResponseGeneral<IGetSummaryData>;
export type IGetResearchDistributionResponse = IResponseGeneral<IGetResearchDistributionData>;
export type IGetWorkflowDistributionResponse = IResponseGeneral<IGetWorkflowDistributionData>;
export type IGetRepositoryStatisticsResponse = IResponseGeneral<IGetRepositoryStatisticsData>;
export type IGetTopCollaboratorsResponse = IResponseGeneral<{ contents: IGetTopCollaboratorsData[]; }>;
export type IGetTopRepositoriesResponse = IResponseGeneral<{ contents: IGetTopRepositoriesData[]; }>;
export type IGetOngoingResearchResponse = TResponseGeneralPaginated<IGetOngoingResearchData>;
export type IGetAverageWorkflowDurationResponse = IResponseGeneral<IGetAverageWorkflowDurationData>;
