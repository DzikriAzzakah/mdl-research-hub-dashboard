<template>
  <section class="px-5 border border-solid border-gray-50 rounded-lg w-full">
    <div class="w-full py-5 flex flex-col gap-1 border-b border-solid border-gray-50">
      <p class="text-gray-900 text-base font-medium">
        Repository
      </p>
      <p class="text-gray-400 text-sm">
        Monitor retention, traffic, and analysis from time to time
      </p>
    </div>
    <CoreFetchSpinner
      v-if="isLoading"
      class="text-normal text-gray-300 py-[10vh]"
    />
    <div
      v-else-if="isError"
      class="w-full py-5 text-center"
    >
      <p class="text-sm text-red-500">
        Failed to load repository statistics data
      </p>
    </div>
    <div
      v-else
      class="w-full py-5 flex flex-col gap-5"
    >
      <div class="border border-solid border-gray-50 rounded-lg w-full p-5 flex">
        <div class="flex-1 border-r-2 border-solid border-gray-50 mr-5">
          <p class="text-sm text-gray-400">
            Views
          </p>
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-semibold text-gray-900">
              {{ repositoryData?.contents.total_views?.toLocaleString() ?? 0 }}
            </h2>
            <WebUiBadge
              :color="repositoryData?.contents.total_views_growth_status === 'increased' ? 'success' : 'error'"
              variant="soft"
              size="sm"
              :icon="repositoryData?.contents.total_views_growth_status === 'increased' ? 'mdi-trending-up' : 'mdi-trending-down'"
            >
              {{ repositoryData?.contents.total_views_growth_percentage ?? 0 }}%
            </WebUiBadge>
          </div>
        </div>
        <div class="flex-1">
          <p class="text-sm text-gray-400">
            Total Contributors
          </p>
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-semibold text-gray-900">
              {{ repositoryData?.contents.total_collaborators?.toLocaleString() ?? 0 }}
            </h2>
            <WebUiBadge
              :color="repositoryData?.contents.total_collaborator_growth_status === 'increased' ? 'success' : 'error'"
              variant="soft"
              size="sm"
              :icon="repositoryData?.contents.total_collaborator_growth_status === 'increased' ? 'mdi-trending-up' : 'mdi-trending-down'"
            >
              {{ repositoryData?.contents.total_collaborator_growth_percentage ?? 0 }}%
            </WebUiBadge>
          </div>
        </div>
      </div>
      <div class="px-5 border border-solid border-gray-50 rounded-lg w-full">
        <div class="w-full flex py-5 border-b border-solid border-gray-50">
          <div class="flex-1 border-r-2 border-solid border-gray-50 mr-5">
            <p class="text-sm text-gray-400">
              Total Interactions
            </p>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-semibold text-gray-900">
                {{ repositoryData?.contents.total_interactions?.toLocaleString() ?? 0 }}
              </h2>
              <WebUiBadge
                :color="repositoryData?.contents.total_interaction_growth_status === 'increased' ? 'success' : 'error'"
                variant="soft"
                size="sm"
                :icon="repositoryData?.contents.total_interaction_growth_status === 'increased' ? 'mdi-trending-up' : 'mdi-trending-down'"
              >
                {{ repositoryData?.contents.total_interaction_growth_percentage ?? 0 }}%
              </WebUiBadge>
            </div>
          </div>
          <div class="flex-1">
            <p class="text-sm text-gray-400">
              Engagement Rate
            </p>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-semibold text-gray-900">
                {{ (repositoryData?.contents.total_engagement_in_percent ?? 0).toFixed(2) }}%
              </h2>
              <WebUiBadge
                :color="repositoryData?.contents.total_engagement_growth_status === 'increased' ? 'success' : 'error'"
                variant="soft"
                size="sm"
                :icon="repositoryData?.contents.total_engagement_growth_status === 'increased' ? 'mdi-trending-up' : 'mdi-trending-down'"
              >
                {{ (repositoryData?.contents.total_engagement_growth_percentage_in_percent ?? 0).toFixed(2) }}%
              </WebUiBadge>
            </div>
          </div>
        </div>
        <div class="px-5 pb-5">
          <UiAtomsChart
            type="area"
            :options="interactionChartOptions"
            :series="interactionChartSeries"
            :height="300"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ApexOptions } from 'apexcharts';
import { getRepositoryStatistics } from '#researchHubDashboard/api/api';
import { QUERY_KEYS } from '#researchHubDashboard/config/constants';
import { useResearchHubDashboardStore } from '#researchHubDashboard/stores/researchHubDashboard';
import { useQuery } from '@tanstack/vue-query';

const store = useResearchHubDashboardStore();

const queryKey = computed(() => [
  QUERY_KEYS.REPOSITORY_STATISTICS,
  store.filters.year,
  store.filters.selected_month_numbers.join(','),
]);

const { data, isLoading, isError } = useQuery({
  queryKey,
  queryFn: async () => {
    const response = await getRepositoryStatistics(store.filterParams);
    return response.data;
  },
  enabled: computed(() => store.filters.selected_month_numbers.length > 0),
});

const repositoryData = computed(() => data.value);

const interactionData = computed(() => {
  return data.value?.contents.interaction_per_date || [];
});

const interactionChartSeries = computed(() => {
  return [
    {
      name: 'Total Interactions',
      data: interactionData.value.map(item => item.total_interactions),
    },
  ];
});

const interactionChartOptions = computed<ApexOptions>(() => ({
  chart: {
    type: 'area',
    toolbar: {
      show: false,
    },
  },
  colors: ['#34CFD2'],
  dataLabels: {
    enabled: false,
  },
  stroke: {
    curve: 'smooth',
    width: 2,
  },
  fill: {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.4,
      opacityTo: 0.1,
      stops: [0, 100],
    },
  },
  markers: {
    size: 5,
    colors: ['#34CFD2'],
    strokeColors: '#fff',
    strokeWidth: 2,
    hover: {
      size: 7,
    },
  },
  xaxis: {
    type: 'datetime',
    categories: interactionData.value.map(item => item.date),
    labels: {
      style: {
        fontSize: '12px',
        colors: '#6B7280',
      },
      datetimeFormatter: {
        year: 'yyyy',
        month: 'MMM',
        day: 'd MMM',
      },
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
  yaxis: {
    labels: {
      style: {
        fontSize: '12px',
        colors: '#6B7280',
      },
    },
  },
  grid: {
    borderColor: '#F3F4F6',
    strokeDashArray: 4,
    padding: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 10,
    },
  },
  tooltip: {
    custom: ({ dataPointIndex }: any) => {
      const dataPoint = interactionData.value[dataPointIndex];
      if (!dataPoint) {
        return '';
      }

      const total = dataPoint.total_interactions;

      const calculatePercentage = (value: number) => {
        if (total === 0) {
          return '0.00';
        }
        return ((value / total) * 100).toFixed(2);
      };

      return `
        <div style="background: white; padding: 16px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); min-width: 260px;">
          <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom:4px; margin-bottom:8px; border-bottom: 2px solid var(--color-gray-200);">
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px; color: #111827;">
              ${new Date(dataPoint.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
            </div>      
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px; color: #111827;">
              ${total}
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 6px;">

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Likes</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(dataPoint.likes)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${dataPoint.likes}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Dislikes</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(dataPoint.dislikes)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${dataPoint.dislikes}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Comments</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(dataPoint.comments)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${dataPoint.comments}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Bookmarks</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(dataPoint.bookmarks)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${dataPoint.bookmarks}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Shares</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(dataPoint.shares)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${dataPoint.shares}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Reports</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(dataPoint.reports)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${dataPoint.reports}
                </span>
              </div>
            </div>

          </div>
        </div>
      `;
    },
  },
}));
</script>
