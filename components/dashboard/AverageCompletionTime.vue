<template>
  <section class="border px-5 border-solid border-gray-50 rounded-lg w-full">
    <div class="w-full py-5 flex flex-col gap-1 border-b border-solid border-gray-50">
      <p class="text-gray-900 text-base font-medium">
        Average Completion Time by Phase
      </p>
      <p class="text-gray-400 text-sm">
        Average duration required to complete each project phase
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
        Failed to load average completion time data
      </p>
    </div>
    <div
      v-else
      class="w-full py-5"
    >
      <div class="flex flex-col gap-4">
        <div class="flex gap-[2px] w-full h-3">
          <div
            v-for="(item, index) in averageTimeData"
            :key="index"
            :style="{
              backgroundColor: item.value > 0 ? item.color : 'var(--color-gray-50)',
              width: `${item.percentage}%`,
            }"
            class="rounded-full flex-shrink-0 transition-all hover:opacity-80 cursor-pointer"
            :title="`${item.name}: ${item.value} days`"
          />
        </div>
        <div class="flex flex-wrap justify-center gap-x-8 gap-y-2">
          <div
            v-for="(item, index) in averageTimeData"
            :key="index"
            class="flex items-center gap-2"
          >
            <div
              class="w-3 h-3 rounded-sm"
              :style="{ backgroundColor: item.color }"
            />
            <span class="text-sm text-gray-700">
              {{ item.name }} ({{ item.value }} days)
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { getAverageWorkflowDuration } from '#researchHubDashboard/api/api';
import { QUERY_KEYS, WORKFLOW_PHASE_LABELS, WORKFLOW_PHASES } from '#researchHubDashboard/config/constants';
import { useResearchHubDashboardStore } from '#researchHubDashboard/stores/researchHubDashboard';
import { getWorkflowPhaseColor } from '#researchHubDashboard/utils/utils';
import { useQuery } from '@tanstack/vue-query';

const store = useResearchHubDashboardStore();

const queryKey = computed(() => [
  QUERY_KEYS.AVERAGE_WORKFLOW_DURATION,
  store.filters.year,
  store.filters.selected_month_numbers.join(','),
]);

const { data, isLoading, isError } = useQuery({
  queryKey,
  queryFn: async () => {
    const response = await getAverageWorkflowDuration(store.filterParams);
    return response.data;
  },
  enabled: computed(() => store.filters.selected_month_numbers.length > 0),
});

const averageTimeData = computed(() => {
  if (!data.value?.contents) {
    return [
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEFINE], value: 0, percentage: 0, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DEFINE) },
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DESIGN], value: 0, percentage: 0, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DESIGN) },
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEVELOP], value: 0, percentage: 0, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DEVELOP) },
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEPLOY], value: 0, percentage: 0, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DEPLOY) },
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DELIVERY], value: 0, percentage: 0, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DELIVERY) },
    ];
  }

  const contents = data.value.contents;

  const totalDays
    = contents.define_in_days
      + contents.design_in_days
      + contents.develop_in_days
      + contents.deploy_in_days
      + contents.delivery_in_days;

  if (totalDays === 0) {
    return [
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEFINE], value: 0, percentage: 20, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DEFINE) },
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DESIGN], value: 0, percentage: 20, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DESIGN) },
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEVELOP], value: 0, percentage: 20, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DEVELOP) },
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEPLOY], value: 0, percentage: 20, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DEPLOY) },
      { name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DELIVERY], value: 0, percentage: 20, color: getWorkflowPhaseColor(WORKFLOW_PHASES.DELIVERY) },
    ];
  }

  return [
    {
      name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEFINE],
      value: contents.define_in_days,
      percentage: Math.round((contents.define_in_days / totalDays) * 100),
      color: getWorkflowPhaseColor(WORKFLOW_PHASES.DEFINE),
    },
    {
      name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DESIGN],
      value: contents.design_in_days,
      percentage: Math.round((contents.design_in_days / totalDays) * 100),
      color: getWorkflowPhaseColor(WORKFLOW_PHASES.DESIGN),
    },
    {
      name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEVELOP],
      value: contents.develop_in_days,
      percentage: Math.round((contents.develop_in_days / totalDays) * 100),
      color: getWorkflowPhaseColor(WORKFLOW_PHASES.DEVELOP),
    },
    {
      name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEPLOY],
      value: contents.deploy_in_days,
      percentage: Math.round((contents.deploy_in_days / totalDays) * 100),
      color: getWorkflowPhaseColor(WORKFLOW_PHASES.DEPLOY),
    },
    {
      name: WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DELIVERY],
      value: contents.delivery_in_days,
      percentage: Math.round((contents.delivery_in_days / totalDays) * 100),
      color: getWorkflowPhaseColor(WORKFLOW_PHASES.DELIVERY),
    },
  ];
});
</script>
