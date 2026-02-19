<template>
  <CoreFetchSpinner
    v-if="false"
    class="text-normal text-gray-300 py-[20vh]"
  />
  <div v-else-if="true">
    <div class="rh-dash">
      <header class="rh-dash__header">
        <div class="rh-dash__header-left">
          <h1 class="rh-dash__title">
            Dashboard Research
          </h1>
          <p class="rh-dash__subtitle">
            Q4 2025 (October, November, Desember)
          </p>
        </div>
        <div>
          <div class="flex gap-3">
            <div class="flex gap-3 items-center">
              <p class="text-gray-700 text-xs">
                Last Sync: 1 Hour Ago
              </p>
              <WebUiButton
                variant="outline"
                color="primary"
                icon="mdi-sync"
              >
                Sync Now
              </WebUiButton>
            </div>
            <div>
              <WebUiAdvanceFilter
                v-model="filters"
                :auto-hide="false"
                @apply="(() => {})"
                @reset="(() => {})"
                @show="(() => {})"
                @cancel="(() => {})"
              >
                <div class="data-access-list__advance-filter">
                  Filtering
                </div>
              </WebUiAdvanceFilter>
            </div>
          </div>
        </div>
      </header>
      <section class="flex items-center gap-6">
        <div class="flex-1 bg-gradient-to-r from-primary-700 to-primary-800 p-5 rounded-lg">
          <div class="flex flex-col gap-1">
            <p class="text-sm text-white">
              Total Research
            </p>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-semibold text-white">
                1,234
              </h2>
            </div>
          </div>
        </div>
        <div class="flex-1 p-5 rounded-lg border border-solid border-gray-50">
          <div class="flex flex-col gap-1">
            <p class="text-sm text-gray-400">
              Draft Research
            </p>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-semibold text-gray-900">
                1,234
              </h2>
              <WebUiBadge
                color="error"
                variant="soft"
                size="sm"
                icon="mdi-trending-down"
              >
                10%
              </WebUiBadge>
            </div>
          </div>
        </div>
        <div class="flex-1 p-5 rounded-lg border border-solid border-gray-50">
          <div class="flex flex-col gap-1">
            <p class="text-sm text-gray-400">
              Ongoing Research
            </p>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-semibold text-gray-900">
                1,234
              </h2>
              <WebUiBadge
                color="error"
                variant="soft"
                size="sm"
                icon="mdi-trending-down"
              >
                10%
              </WebUiBadge>
            </div>
          </div>
        </div>
        <div class="flex-1 p-5 rounded-lg border border-solid border-gray-50">
          <div class="flex flex-col gap-1">
            <p class="text-sm text-gray-400">
              Completed Research
            </p>
            <div class="flex items-center gap-2">
              <h2 class="text-xl font-semibold text-gray-900">
                1,234
              </h2>
              <WebUiBadge
                color="success"
                variant="soft"
                size="sm"
                icon="mdi-trending-up"
              >
                10%
              </WebUiBadge>
            </div>
          </div>
        </div>
      </section>
      <section class="border border-solid border-gray-50 rounded-lg w-full">
        <div class="w-full p-5 flex flex-col gap-1">
          <p class="text-gray-900 text-base font-medium">
            Research Distribution
          </p>
          <p class="text-gray-400 text-sm">
            Amount of research projects by step
          </p>
        </div>
        <div class="w-full p-5 pt-0">
          <UiAtomsChart
            type="bar"
            :options="chartOptions"
            :series="chartSeries"
            :height="350"
          />
        </div>
      </section>
      <section class="w-full flex gap-6">
        <section class="border border-solid border-gray-50 rounded-lg flex-1">
          <div class="w-full p-5 flex flex-col gap-1">
            <p class="text-gray-900 text-base font-medium">
              5D Distribution
            </p>
            <p class="text-gray-400 text-sm">
              Distribution of active projects among methodology phases
            </p>
          </div>
          <div class="w-full p-5 pt-0">
            <UiAtomsChart
              type="donut"
              :options="donutChartOptions"
              :series="donutChartSeries"
              :height="300"
            />
          </div>
        </section>
        <section class="border border-solid border-gray-50 rounded-lg flex-1">
          <div class="w-full p-5 pb-0 flex flex-col gap-1">
            <p class="text-gray-900 text-base font-medium">
              5D Total
            </p>
            <p class="text-gray-400 text-sm">
              Numbers of ongoing research among methodology phases
            </p>
          </div>
          <div class="w-full p-5 pt-0">
            <UiAtomsChart
              type="bar"
              :options="horizontalBarChartOptions"
              :series="horizontalBarChartSeries"
              :height="300"
            />
          </div>
        </section>
      </section>
      <section class="border border-solid border-gray-50 rounded-lg w-full">
        <div class="w-full p-5 flex flex-col gap-1">
          <p class="text-gray-900 text-base font-medium">
            Average Completion Time by Phase
          </p>
          <p class="text-gray-400 text-sm">
            Average duration required to complete each project phase
          </p>
        </div>
        <div class="w-full p-5">
          <div class="flex flex-col gap-4">
            <div class="flex gap-[2px] w-full h-3">
              <div
                v-for="(item, index) in averageTimeData"
                :key="index"
                :style="{
                  backgroundColor: item.color,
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
      <section class="border border-solid border-gray-50 rounded-lg w-full">
        <div class="w-full p-5 flex flex-col gap-1">
          <p class="text-gray-900 text-base font-medium">
            Repository
          </p>
          <p class="text-gray-400 text-sm">
            Monitor retention, traffic, and analysis from time to time
          </p>
        </div>
        <div class="w-full p-5 flex flex-col gap-5">
          <div class="border border-solid border-gray-50 rounded-lg w-full p-5 flex">
            <div class="flex-1 border-r-2 border-solid border-gray-50 mr-5">
              <p class="text-sm text-gray-400">
                Views
              </p>
              <div class="flex items-center gap-2">
                <h2 class="text-xl font-semibold text-gray-900">
                  1,234
                </h2>
                <WebUiBadge
                  color="error"
                  variant="soft"
                  size="sm"
                  icon="mdi-trending-down"
                >
                  10%
                </WebUiBadge>
              </div>
            </div>
            <div class="flex-1">
              <p class="text-sm text-gray-400">
                Total Contributors
              </p>
              <div class="flex items-center gap-2">
                <h2 class="text-xl font-semibold text-gray-900">
                  1,234
                </h2>
                <WebUiBadge
                  color="success"
                  variant="soft"
                  size="sm"
                  icon="mdi-trending-up"
                >
                  10%
                </WebUiBadge>
              </div>
            </div>
          </div>
          <div class="border border-solid border-gray-50 rounded-lg w-full">
            <div class="w-full flex p-5">
              <div class="flex-1 border-r-2 border-solid border-gray-50 mr-5">
                <p class="text-sm text-gray-400">
                  Total Interactions
                </p>
                <div class="flex items-center gap-2">
                  <h2 class="text-xl font-semibold text-gray-900">
                    1,234
                  </h2>
                  <WebUiBadge
                    color="error"
                    variant="soft"
                    size="sm"
                    icon="mdi-trending-down"
                  >
                    10%
                  </WebUiBadge>
                </div>
              </div>
              <div class="flex-1">
                <p class="text-sm text-gray-400">
                  Engagement Rate
                </p>
                <div class="flex items-center gap-2">
                  <h2 class="text-xl font-semibold text-gray-900">
                    1,234
                  </h2>
                  <WebUiBadge
                    color="success"
                    variant="soft"
                    size="sm"
                    icon="mdi-trending-up"
                  >
                    10%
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
    </div>
  </div>
  <UiMoleculesEmptyState
    v-else
    title="No Data Available"
    description=""
  >
    <template #empty-image>
      <div class="mx-auto">
        <img
          src="/img/logo/logo.svg"
          alt="brand"
          class="w-12 h-12 aspect-square mb-6"
        >
      </div>
    </template>
  </UiMoleculesEmptyState>
</template>

<script setup lang="ts">
import type { ApexOptions } from 'apexcharts';

definePageMeta({
  layout: 'full',
  middleware: ['research-hub-dashboard'],
});

const filters = ref({});

const chartSeries = ref([
  {
    name: 'Product Management',
    data: [50, 15, 25, 5, 10, 40],
  },
  {
    name: 'Non Product Management',
    data: [20, 20, 25, 30, 25, 30],
  },
]);

const chartOptions = ref<ApexOptions>({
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
  colors: ['var(--color-primary-400)', 'var(--color-primary-500)'],
  xaxis: {
    categories: ['Draft', 'Review Sponsor', 'Approval RM', 'Ongoing (5D)', 'Handover', 'Repository'],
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
});

// 5D Distribution Donut Chart
const donutChartSeries = ref([20.63, 26.98, 25.40, 14.29, 12.70]);

const donutChartOptions = ref<ApexOptions>({
  chart: {
    type: 'donut',
  },
  labels: ['Define', 'Design', 'Develop', 'Deploy', 'Delivery'],
  colors: ['var(--color-primary-400)', 'var(--color-primary-500)', 'var(--color-primary-600)', 'var(--color-primary-700)', 'var(--color-primary-800)'],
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
            formatter: () => '215',
          },
          value: {
            fontSize: '28px',
            fontWeight: 600,
            color: 'var(--color-gray-800)',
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
    formatter: (seriesName: string, opts: any) => {
      const value = opts.w.globals.series[opts.seriesIndex];
      return `${seriesName} <span style="margin-left: auto; font-weight: 600;">${value}%</span>`;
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
      formatter: (val: number) => `${val}%`,
    },
  },
});

// 5D Total Horizontal Bar Chart
const horizontalBarChartSeries = ref([
  {
    name: 'Projects',
    data: [50, 70, 60, 40, 35],
  },
]);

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
    categories: ['Define', 'Design', 'Develop', 'Deploy', 'Delivery'],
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

const averageTimeData = ref([
  { name: 'Define', value: 18, percentage: 20, color: 'var(--color-primary-400)' },
  { name: 'Design', value: 30, percentage: 33, color: 'var(--color-primary-500)' },
  { name: 'Develop', value: 24, percentage: 27, color: 'var(--color-primary-600)' },
  { name: 'Deploy', value: 12, percentage: 13, color: 'var(--color-primary-700)' },
  { name: 'Delivery', value: 6, percentage: 7, color: 'var(--color-primary-800)' },
]);

// Interaction data from API
const interactionData = ref([
  {
    date: '2026-02-07',
    likes: 6,
    dislikes: 0,
    comments: 0,
    bookmarks: 0,
    shares: 0,
    reports: 0,
    total_interactions: 6,
  },
  {
    date: '2026-02-18',
    likes: 1,
    dislikes: 2,
    comments: 6,
    bookmarks: 0,
    shares: 2,
    reports: 1,
    total_interactions: 12,
  },
  {
    date: '2026-03-05',
    likes: 8,
    dislikes: 1,
    comments: 3,
    bookmarks: 2,
    shares: 1,
    reports: 0,
    total_interactions: 15,
  },
  {
    date: '2026-03-12',
    likes: 12,
    dislikes: 0,
    comments: 8,
    bookmarks: 5,
    shares: 3,
    reports: 0,
    total_interactions: 28,
  },
  {
    date: '2026-03-20',
    likes: 4,
    dislikes: 3,
    comments: 2,
    bookmarks: 1,
    shares: 0,
    reports: 2,
    total_interactions: 12,
  },
  {
    date: '2026-04-02',
    likes: 15,
    dislikes: 1,
    comments: 12,
    bookmarks: 7,
    shares: 5,
    reports: 0,
    total_interactions: 40,
  },
  {
    date: '2026-04-15',
    likes: 3,
    dislikes: 4,
    comments: 1,
    bookmarks: 0,
    shares: 1,
    reports: 3,
    total_interactions: 12,
  },
  {
    date: '2026-04-28',
    likes: 9,
    dislikes: 2,
    comments: 5,
    bookmarks: 3,
    shares: 2,
    reports: 0,
    total_interactions: 21,
  },
  {
    date: '2026-05-10',
    likes: 20,
    dislikes: 0,
    comments: 15,
    bookmarks: 10,
    shares: 8,
    reports: 0,
    total_interactions: 53,
  },
  {
    date: '2026-05-22',
    likes: 5,
    dislikes: 1,
    comments: 4,
    bookmarks: 2,
    shares: 1,
    reports: 0,
    total_interactions: 13,
  },
  {
    date: '2026-06-03',
    likes: 11,
    dislikes: 3,
    comments: 7,
    bookmarks: 4,
    shares: 3,
    reports: 1,
    total_interactions: 29,
  },
  {
    date: '2026-06-18',
    likes: 7,
    dislikes: 2,
    comments: 9,
    bookmarks: 1,
    shares: 4,
    reports: 0,
    total_interactions: 23,
  },
]);

const interactionChartSeries = ref([
  {
    name: 'Total Interactions',
    data: interactionData.value.map(item => item.total_interactions),
  },
]);

const interactionChartOptions = ref<ApexOptions>({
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
    custom: ({ series: _series, seriesIndex: _seriesIndex, dataPointIndex, w: _w }: any) => {
      const data = interactionData.value[dataPointIndex];
      const total = data.total_interactions;

      const calculatePercentage = (value: number) => {
        return ((value / total) * 100).toFixed(2);
      };

      return `
        <div style="background: white; padding: 16px; border-radius: 8px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); min-width: 260px;">
          <div style="display: flex; justify-content: space-between; align-items: center; padding-bottom:4px; margin-bottom:8px; border-bottom: 2px solid var(--color-gray-200);">
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px; color: #111827;">
              ${new Date(data.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
            </div>      
            <div style="font-weight: 600; font-size: 14px; margin-bottom: 4px; color: #111827;">
              ${total}
            </div>
          </div>

          <div style="display: flex; flex-direction: column; gap: 6px;">

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Likes</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(data.likes)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${data.likes}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Dislikes</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(data.dislikes)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${data.dislikes}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Comments</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(data.comments)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${data.comments}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Bookmarks</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(data.bookmarks)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${data.bookmarks}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Shares</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(data.shares)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${data.shares}
                </span>
              </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 13px;">
              <span style="color: #6B7280;">Reports</span>
              <div style="display: flex; align-items: center; gap: 4px;">
                <span style="color: #6B7280;">(${calculatePercentage(data.reports)}%)</span>
                <span style="font-weight: 600; color: #111827; align-self: flex-end; width: 40px; text-align: end;">
                  ${data.reports}
                </span>
              </div>
            </div>

          </div>
        </div>
      `;
    },
  },
});
</script>

<style>
.rh-dash {
  @apply bg-white flex flex-col gap-6;
}

.rh-dash__header {
  @apply w-full py-4 flex justify-between;
}

.rh-dash__title {
  @apply text-lg font-semibold;
}

.rh-dash__subtitle {
  @apply text-base text-gray-400;
}
</style>
