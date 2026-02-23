<template>
  <section class="w-full flex gap-6">
    <section class="border px-5 border-solid border-gray-50 rounded-lg flex-1">
      <div class="w-full py-5 flex flex-col gap-1 border-b border-solid border-gray-50">
        <p class="text-gray-900 text-base font-medium">
          5D Distribution
        </p>
        <p class="text-gray-400 text-sm">
          Distribution of active projects among methodology phases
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
          Failed to load 5D distribution data
        </p>
      </div>
      <div
        v-else
        class="w-full py-5 pt-0"
      >
        <UiAtomsChart
          type="donut"
          :options="donutChartOptions"
          :series="donutChartSeries"
          :height="300"
        />
      </div>
    </section>
    <section class="border px-5 border-solid border-gray-50 rounded-lg flex-1">
      <div class="w-full py-5 flex flex-col gap-1 border-b border-solid border-gray-50">
        <p class="text-gray-900 text-base font-medium">
          5D Total
        </p>
        <p class="text-gray-400 text-sm">
          Numbers of ongoing research among methodology phases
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
          Failed to load 5D total data
        </p>
      </div>
      <div
        v-else
        class="w-full py-5 pt-0"
      >
        <UiAtomsChart
          type="bar"
          :options="horizontalBarChartOptions"
          :series="horizontalBarChartSeries"
          :height="300"
        />
      </div>
    </section>
  </section>
</template>

<script setup lang="ts">
import type { ApexOptions } from 'apexcharts';
import { getWorkflowDistribution } from '#researchHubDashboard/api/api';
import { QUERY_KEYS, WORKFLOW_PHASE_LABELS, WORKFLOW_PHASES } from '#researchHubDashboard/config/constants';
import { useResearchHubDashboardStore } from '#researchHubDashboard/stores/researchHubDashboard';
import { getWorkflowPhaseColor } from '#researchHubDashboard/utils/utils';
import { useQuery } from '@tanstack/vue-query';

const store = useResearchHubDashboardStore();

const queryKey = computed(() => [
  QUERY_KEYS.WORKFLOW_DISTRIBUTION,
  store.filters.year,
  store.filters.selected_month_numbers.join(','),
]);

const { data, isLoading, isError } = useQuery({
  queryKey,
  queryFn: async () => {
    const response = await getWorkflowDistribution(store.filterParams);
    return response.data;
  },
  enabled: computed(() => store.filters.selected_month_numbers.length > 0),
});

const donutChartSeries = computed(() => {
  if (!data.value?.contents) {
    return [0, 0, 0, 0, 0];
  }

  const contents = data.value.contents;
  return [
    contents[WORKFLOW_PHASES.DEFINE].percentage,
    contents[WORKFLOW_PHASES.DESIGN].percentage,
    contents[WORKFLOW_PHASES.DEVELOP].percentage,
    contents[WORKFLOW_PHASES.DEPLOY].percentage,
    contents[WORKFLOW_PHASES.DELIVERY].percentage,
  ];
});

const totalProjectsCount = computed(() => {
  if (!data.value?.contents) {
    return 0;
  }

  const contents = data.value.contents;
  return (
    contents[WORKFLOW_PHASES.DEFINE].count
    + contents[WORKFLOW_PHASES.DESIGN].count
    + contents[WORKFLOW_PHASES.DEVELOP].count
    + contents[WORKFLOW_PHASES.DEPLOY].count
    + contents[WORKFLOW_PHASES.DELIVERY].count
  );
});

const horizontalBarChartSeries = computed(() => {
  if (!data.value?.contents) {
    return [{ name: 'Projects', data: [0, 0, 0, 0, 0] }];
  }

  const contents = data.value.contents;
  return [
    {
      name: 'Projects',
      data: [
        contents[WORKFLOW_PHASES.DEFINE].count,
        contents[WORKFLOW_PHASES.DESIGN].count,
        contents[WORKFLOW_PHASES.DEVELOP].count,
        contents[WORKFLOW_PHASES.DEPLOY].count,
        contents[WORKFLOW_PHASES.DELIVERY].count,
      ],
    },
  ];
});

const donutChartOptions = computed<ApexOptions>(() => ({
  chart: {
    type: 'donut',
  },
  labels: [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEFINE], WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DESIGN], WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEVELOP], WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEPLOY], WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DELIVERY]],
  colors: [getWorkflowPhaseColor(WORKFLOW_PHASES.DEFINE), getWorkflowPhaseColor(WORKFLOW_PHASES.DESIGN), getWorkflowPhaseColor(WORKFLOW_PHASES.DEVELOP), getWorkflowPhaseColor(WORKFLOW_PHASES.DEPLOY), getWorkflowPhaseColor(WORKFLOW_PHASES.DELIVERY)],
  plotOptions: {
    pie: {
      donut: {
        size: '70%',
        labels: {
          show: true,
          total: {
            show: true,
            label: 'Projects',
            fontSize: '18px',
            fontWeight: 400,
            color: 'var(--color-gray-700)',
            formatter: () => totalProjectsCount.value.toString(),
          },
          value: {
            show: true,
            fontSize: '28px',
            fontWeight: 600,
            color: 'var(--color-gray-800)',
            formatter: (val: string) => {
              const contents = data.value?.contents;
              if (!contents) {
                return '0';
              };

              const countMap: Record<string, number> = {
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEFINE]]: contents[WORKFLOW_PHASES.DEFINE].percentage,
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DESIGN]]: contents[WORKFLOW_PHASES.DESIGN].percentage,
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEVELOP]]: contents[WORKFLOW_PHASES.DEVELOP].percentage,
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEPLOY]]: contents[WORKFLOW_PHASES.DEPLOY].percentage,
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DELIVERY]]: contents[WORKFLOW_PHASES.DELIVERY].percentage,
              };

              const percentageMap: Record<string, number> = {
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEFINE]]: contents[WORKFLOW_PHASES.DEFINE].percentage,
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DESIGN]]: contents[WORKFLOW_PHASES.DESIGN].percentage,
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEVELOP]]: contents[WORKFLOW_PHASES.DEVELOP].percentage,
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEPLOY]]: contents[WORKFLOW_PHASES.DEPLOY].percentage,
                [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DELIVERY]]: contents[WORKFLOW_PHASES.DELIVERY].percentage,
              };

              const phaseName = Object.keys(percentageMap).find(
                key => Math.abs(percentageMap[key] - Number.parseFloat(val)) < 0.01,
              );

              return phaseName ? countMap[phaseName].toString() : val;
            },
          },
        },
      },
    },
  },
  legend: {
    position: 'right',
    fontSize: '14px',
    offsetY: 0,
    height: 300,
    formatter: (seriesName: string, _opts: any) => {
      const contents = data.value?.contents;
      if (!contents) {
        return `${seriesName} <span style="margin-left: auto; font-weight: 600;">0%</span>`;
      }

      const percentageMap: Record<string, number> = {
        [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEFINE]]: contents[WORKFLOW_PHASES.DEFINE].percentage,
        [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DESIGN]]: contents[WORKFLOW_PHASES.DESIGN].percentage,
        [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEVELOP]]: contents[WORKFLOW_PHASES.DEVELOP].percentage,
        [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEPLOY]]: contents[WORKFLOW_PHASES.DEPLOY].percentage,
        [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DELIVERY]]: contents[WORKFLOW_PHASES.DELIVERY].percentage,
      };

      const percentage = percentageMap[seriesName] || 0;
      return `${seriesName} <span style="margin-left: auto; font-weight: 600;">${percentage}%</span>`;
    },
    itemMargin: {
      horizontal: 10,
      vertical: 8,
    },
  },
  dataLabels: {
    enabled: false,
  },
  tooltip: {
    y: {
      formatter: (val: number, opts: any) => {
        const contents = data.value?.contents;
        if (!contents) {
          return `${val}%`;
        };

        const seriesIndex = opts.seriesIndex;
        const phases = [WORKFLOW_PHASES.DEFINE, WORKFLOW_PHASES.DESIGN, WORKFLOW_PHASES.DEVELOP, WORKFLOW_PHASES.DEPLOY, WORKFLOW_PHASES.DELIVERY];
        const phase = phases[seriesIndex];
        const count = contents[phase as keyof typeof contents].count;

        return `${count} projects (${val}%)`;
      },
    },
  },
}));

const horizontalBarChartOptions = ref<ApexOptions>({
  chart: {
    type: 'bar',
    toolbar: {
      show: false,
    },
  },
  plotOptions: {
    bar: {
      horizontal: true,
      borderRadius: 6,
      barHeight: '30%',
      dataLabels: {
        position: 'top',
      },
    },
  },
  colors: ['#34CFD2'],
  xaxis: {
    categories: [WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEFINE], WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DESIGN], WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEVELOP], WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DEPLOY], WORKFLOW_PHASE_LABELS[WORKFLOW_PHASES.DELIVERY]],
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
        fontSize: '14px',
        colors: 'var(--color-gray-700)',
      },
    },
  },
  dataLabels: {
    enabled: true,
    offsetX: 30,
    style: {
      fontSize: '14px',
      fontWeight: 600,
      colors: ['var(--color-gray-700)'],
    },
  },
  grid: {
    borderColor: '#F3F4F6',
    xaxis: {
      lines: {
        show: true,
      },
    },
    yaxis: {
      lines: {
        show: false,
      },
    },
  },
  tooltip: {
    y: {
      formatter: (val: number) => `${val} projects`,
    },
  },
  legend: {
    show: false,
  },
});
</script>
