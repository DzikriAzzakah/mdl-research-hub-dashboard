<template>
  <section class="px-5 border border-solid border-gray-50 rounded-lg w-full">
    <div class="w-full py-5 flex flex-col gap-1 border-b border-solid border-gray-50">
      <p class="text-gray-900 text-base font-medium">
        Research Distribution
      </p>
      <p class="text-gray-400 text-sm">
        Amount of research projects by step
      </p>
    </div>
    <CoreFetchSpinner
      v-if="isLoading"
      class="text-normal text-gray-300 py-[10vh]"
    />
    <div
      v-else-if="isError"
      class="w-full py-5 pt-0 text-center"
    >
      <p class="text-sm text-red-500">
        Failed to load research distribution data
      </p>
    </div>
    <div
      v-else
      class="w-full py-5 pt-0"
    >
      <UiAtomsChart
        type="bar"
        :options="chartOptions"
        :series="chartSeries"
        :height="350"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ApexOptions } from 'apexcharts';
import { getResearchDistribution } from '#researchHubDashboard/api/api';
import { QUERY_KEYS, RESEARCH_STATUS, RESEARCH_TYPE } from '#researchHubDashboard/config/constants';
import { useResearchHubDashboardStore } from '#researchHubDashboard/stores/researchHubDashboard';
import { getResearchStatusLabel, getResearchTypeColor, getResearchTypeLabel } from '#researchHubDashboard/utils/utils';
import { useQuery } from '@tanstack/vue-query';

const store = useResearchHubDashboardStore();

const queryKey = computed(() => [
  QUERY_KEYS.RESEARCH_DISTRIBUTION,
  store.filters.year,
  store.filters.selected_month_numbers.join(','),
]);

const { data, isLoading, isError } = useQuery({
  queryKey,
  queryFn: async () => {
    const response = await getResearchDistribution(store.filterParams);
    return response.data;
  },
  enabled: computed(() => store.filters.selected_month_numbers.length > 0),
});

const chartCategories = computed(() => {
  return [
    getResearchStatusLabel(RESEARCH_STATUS.DRAFT),
    getResearchStatusLabel(RESEARCH_STATUS.REVIEW_SPONSOR),
    getResearchStatusLabel(RESEARCH_STATUS.APPROVAL_RM),
    getResearchStatusLabel(RESEARCH_STATUS.ONGOING),
    getResearchStatusLabel(RESEARCH_STATUS.HANDOVER),
    getResearchStatusLabel(RESEARCH_STATUS.REPOSITORY),
  ];
});

const chartSeries = computed(() => {
  if (!data.value?.contents) {
    return [
      { name: getResearchTypeLabel(RESEARCH_TYPE.PRODUCT_MANAGEMENT), data: [0, 0, 0, 0, 0, 0] },
      { name: getResearchTypeLabel(RESEARCH_TYPE.NON_PRODUCT_MANAGEMENT), data: [0, 0, 0, 0, 0, 0] },
    ];
  }

  const contents = data.value.contents;

  return [
    {
      name: getResearchTypeLabel(RESEARCH_TYPE.PRODUCT_MANAGEMENT),
      data: [
        contents.draft.product_management,
        contents.on_review_sponsor.product_management,
        contents.approval_rm.product_management,
        contents.ongoing.product_management,
        contents.handover.product_management,
        contents.repository.product_management,
      ],
    },
    {
      name: getResearchTypeLabel(RESEARCH_TYPE.NON_PRODUCT_MANAGEMENT),
      data: [
        contents.draft.non_product_management,
        contents.on_review_sponsor.non_product_management,
        contents.approval_rm.non_product_management,
        contents.ongoing.non_product_management,
        contents.handover.non_product_management,
        contents.repository.non_product_management,
      ],
    },
  ];
});

const chartColors = computed(() => [
  getResearchTypeColor(RESEARCH_TYPE.PRODUCT_MANAGEMENT),
  getResearchTypeColor(RESEARCH_TYPE.NON_PRODUCT_MANAGEMENT),
]);

const chartOptions = computed<ApexOptions>(() => ({
  chart: {
    type: 'bar',
    stacked: true,
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: false,
      columnWidth: '25%',
      borderRadius: 8,
      borderRadiusApplication: 'end',
    },
  },
  colors: chartColors.value,
  xaxis: {
    categories: chartCategories.value,
    labels: {
      style: {
        fontSize: '12px',
        colors: 'var(--color-gray-700)',
      },
    },
  },
  yaxis: {
    labels: {
      style: {
        fontSize: '12px',
        colors: 'var(--color-gray-700)',
      },
    },
  },
  legend: {
    position: 'bottom',
    horizontalAlign: 'center',
    fontSize: '12px',
    itemMargin: {
      horizontal: 16,
      vertical: 8,
    },
  },
  dataLabels: {
    enabled: false,
  },
  grid: {
    strokeDashArray: 4,
    padding: {
      left: 100,
      right: 100,
    },
  },
  tooltip: {
    y: {
      formatter: (val: number) => `${val} Projects`,
    },
  },
}));
</script>
