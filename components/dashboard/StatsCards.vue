<template>
  <CoreFetchSpinner
    v-if="isLoading"
    class="text-normal text-gray-300 py-[10vh]"
  />
  <section
    v-else
    class="w-full flex items-center gap-6"
  >
    <div class="flex-[0_0_calc((100%-1.5rem)/4)] bg-gradient-to-r from-primary-700 to-primary-800 p-5 rounded-lg">
      <div
        v-if="isError"
        class="flex flex-col gap-1"
      >
        <p class="text-sm text-white">
          Total Research
        </p>
        <p class="text-xs text-red-200">
          Failed to load data
        </p>
      </div>
      <div
        v-else
        class="flex flex-col gap-1"
      >
        <p class="text-sm text-white">
          Total Research
        </p>
        <div class="flex items-center gap-2">
          <h2 class="text-xl font-semibold text-white">
            {{ summaryData?.total_research?.toLocaleString() ?? 0 }}
          </h2>
        </div>
      </div>
    </div>
    <div class="flex-[0_0_calc((100%-1.5rem)*3/4)] flex gap-6 p-5 rounded-lg border border-solid border-gray-50">
      <div class="flex-1 border-r border-solid border-gray-50">
        <div
          v-if="isError"
          class="flex flex-col gap-1"
        >
          <p class="text-sm text-gray-400">
            Draft Research
          </p>
          <p class="text-xs text-red-500">
            Failed to load data
          </p>
        </div>
        <div
          v-else
          class="flex flex-col gap-1"
        >
          <p class="text-sm text-gray-400">
            Draft Research
          </p>
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-semibold text-gray-900">
              {{ summaryData?.total_draft?.toLocaleString() ?? 0 }}
            </h2>
            <WebUiBadge
              :color="summaryData?.total_draft_growth_status === 'increased' ? 'success' : 'error'"
              variant="soft"
              size="sm"
              :icon="summaryData?.total_draft_growth_status === 'increased' ? 'mdi-trending-up' : 'mdi-trending-down'"
            >
              {{ summaryData?.total_draft_growth_percentage ?? 0 }}%
            </WebUiBadge>
          </div>
        </div>
      </div>
      <div class="flex-1 border-r border-solid border-gray-50">
        <div
          v-if="isError"
          class="flex flex-col gap-1"
        >
          <p class="text-sm text-gray-400">
            Ongoing Research
          </p>
          <p class="text-xs text-red-500">
            Failed to load data
          </p>
        </div>
        <div
          v-else
          class="flex flex-col gap-1"
        >
          <p class="text-sm text-gray-400">
            Ongoing Research
          </p>
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-semibold text-gray-900">
              {{ summaryData?.total_ongoing?.toLocaleString() ?? 0 }}
            </h2>
            <WebUiBadge
              :color="summaryData?.total_ongoing_growth_status === 'increased' ? 'success' : 'error'"
              variant="soft"
              size="sm"
              :icon="summaryData?.total_ongoing_growth_status === 'increased' ? 'mdi-trending-up' : 'mdi-trending-down'"
            >
              {{ summaryData?.total_ongoing_growth_percentage ?? 0 }}%
            </WebUiBadge>
          </div>
        </div>
      </div>
      <div class="flex-1">
        <div
          v-if="isError"
          class="flex flex-col gap-1"
        >
          <p class="text-sm text-gray-400">
            Completed Research
          </p>
          <p class="text-xs text-red-500">
            Failed to load data
          </p>
        </div>
        <div
          v-else
          class="flex flex-col gap-1"
        >
          <p class="text-sm text-gray-400">
            Completed Research
          </p>
          <div class="flex items-center gap-2">
            <h2 class="text-xl font-semibold text-gray-900">
              {{ summaryData?.total_completed?.toLocaleString() ?? 0 }}
            </h2>
            <WebUiBadge
              :color="summaryData?.total_completed_growth_status === 'increased' ? 'success' : 'error'"
              variant="soft"
              size="sm"
              :icon="summaryData?.total_completed_growth_status === 'increased' ? 'mdi-trending-up' : 'mdi-trending-down'"
            >
              {{ summaryData?.total_completed_growth_percentage ?? 0 }}%
            </WebUiBadge>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { getSummary, type IGetSummaryData } from '#researchHubDashboard/api/api';
import { QUERY_KEYS } from '#researchHubDashboard/config/constants';
import { useResearchHubDashboardStore } from '#researchHubDashboard/stores/researchHubDashboard';
import { useQuery } from '@tanstack/vue-query';

const store = useResearchHubDashboardStore();

const queryKey = computed(() => [
  QUERY_KEYS.SUMMARY,
  store.filters.year,
  store.filters.selected_month_numbers.join(','),
]);

const { data, isLoading, isError } = useQuery({
  queryKey,
  queryFn: async () => {
    const response = await getSummary(store.filterParams);
    return response.data;
  },
  enabled: computed(() => store.filters.selected_month_numbers.length > 0),
});

const summaryData = computed<IGetSummaryData['contents'] | undefined>(() => data.value?.contents);
</script>
