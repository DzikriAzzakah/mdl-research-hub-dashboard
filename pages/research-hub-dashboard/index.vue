<template>
  <div>
    <div class="rh-dash">
      <header class="rh-dash__header">
        <div class="rh-dash__header-left">
          <h1 class="rh-dash__title">
            Dashboard Research
          </h1>
          <p class="rh-dash__subtitle">
            {{ filterSubtitle }}
          </p>
        </div>
        <div>
          <div class="flex gap-3">
            <div class="flex gap-3 items-center">
              <p class="text-gray-700 text-xs">
                Last Sync: {{ relativeLastSync }}
              </p>
              <WebUiButton
                variant="outline"
                color="primary"
                icon="mdi-sync"
                :loading="isSyncing"
                :disabled="isSyncing"
                @click="handleSyncNow"
              >
                Sync Now
              </WebUiButton>
            </div>
            <div>
              <WebUiAdvanceFilter
                v-model="filters"
                :auto-hide="false"
                @apply="handleApplyFilter"
                @reset="handleResetFilter"
                @show="onFilterShow"
                @cancel="handleCancelFilter"
              >
                <div class="space-y-4">
                  <WebUiFormGroup
                    label="Year"
                    class="w-full self-stretch"
                  >
                    <WebUiSelect
                      v-model="selectedYearOption"
                      :options="yearOptions"
                      option-label="label"
                      option-value="value"
                      placeholder="Select Year"
                      :select-props="{ contentWrapperClass: '!z-[10000]' }"
                    />
                  </WebUiFormGroup>

                  <WebUiFormGroup
                    label="Quarter"
                    class="w-full self-stretch"
                  >
                    <div class="flex gap-4">
                      <WebUiRadio
                        v-for="q in 4"
                        :key="q"
                        v-model="filters.quarter"
                        :label="`Q${q}`"
                        :value="q"
                      />
                    </div>
                  </WebUiFormGroup>

                  <WebUiFormGroup
                    label="Month"
                    class="w-full self-stretch"
                  >
                    <div class="flex gap-4 flex-wrap">
                      <WebUiCheckbox
                        v-for="month in availableMonths"
                        :key="month.value"
                        :checked="filters.months.includes(month.value)"
                        :value="month.value"
                        :label="month.label"
                        @change="handleMonthChange"
                      />
                    </div>
                  </WebUiFormGroup>
                </div>
              </WebUiAdvanceFilter>
            </div>
          </div>
        </div>
      </header>
      <DashboardStatsCards />
      <DashboardResearchDistributionChart />
      <DashboardFiveDCharts />
      <DashboardAverageCompletionTime />
      <DashboardRepositorySection />
      <DashboardRepositoryViewCollaborators />
      <DashboardOngoingResearch />
    </div>
  </div>
</template>

<script setup lang="ts">
import { MONTH_NAMES, QUARTER_MONTHS_MAP, YEAR_START } from '#researchHubDashboard/config/constants';
import { useResearchHubDashboardStore } from '#researchHubDashboard/stores/researchHubDashboard';
import { getRelativeTime } from '#researchHubDashboard/utils/utils';
import { useQueryClient } from '@tanstack/vue-query';

definePageMeta({
  layout: 'full',
  middleware: ['research-hub-dashboard'],
});

const store = useResearchHubDashboardStore();
const queryClient = useQueryClient();

const lastSyncTime = ref<Date>(new Date());
const relativeLastSync = ref<string>('Just now');
const isSyncing = ref<boolean>(false);

const updateRelativeTime = () => {
  relativeLastSync.value = getRelativeTime(lastSyncTime.value);
};

let intervalId: NodeJS.Timeout | null = null;
onMounted(() => {
  updateRelativeTime();
  intervalId = setInterval(updateRelativeTime, 20000);
});

onUnmounted(() => {
  if (intervalId) {
    clearInterval(intervalId);
  }
});

function getCurrentQuarter(month: number): number {
  return Math.ceil(month / 3);
}

function getMonthsUpToNow(quarter: number, currentMonth: number): number[] {
  const quarterMonths = QUARTER_MONTHS_MAP[quarter];
  return quarterMonths.filter(month => month <= currentMonth);
}

const now = new Date();
const currentYear = now.getFullYear();
const currentMonth = now.getMonth() + 1;
const currentQuarter = getCurrentQuarter(currentMonth);

const filters = ref({
  year: currentYear,
  quarter: currentQuarter,
  months: getMonthsUpToNow(currentQuarter, currentMonth),
});

let oldFilters: { year: number; quarter: number; months: number[]; } = {
  year: currentYear,
  quarter: currentQuarter,
  months: getMonthsUpToNow(currentQuarter, currentMonth),
};

onMounted(() => {
  store.setFilters({
    year: filters.value.year,
    selected_month_numbers: filters.value.months,
  });
});

const yearOptions = computed(() => {
  const currentYear = new Date().getFullYear();

  return Array.from(
    { length: currentYear - YEAR_START + 1 },
    (_, i) => currentYear - i,
  ).map(year => ({
    label: String(year),
    value: year,
  }));
});

const selectedYearOption = computed({
  get: () => {
    return yearOptions.value.find(opt => opt.value === filters.value.year);
  },
  set: (value: { label: string; value: number; } | undefined) => {
    filters.value.year = value?.value ?? currentYear;
  },
});

const availableMonths = computed(() => {
  if (!filters.value.quarter) {
    return [];
  }

  const monthNumbers = QUARTER_MONTHS_MAP[filters.value.quarter];
  return monthNumbers.map(monthNum => ({
    label: MONTH_NAMES[monthNum - 1],
    value: monthNum,
  }));
});

const filterSubtitle = computed(() => {
  const year = store.filters.year;
  const selectedMonths = store.filters.selected_month_numbers;

  let quarter = 1;
  if (selectedMonths.length > 0) {
    const firstMonth = Math.min(...selectedMonths);
    quarter = Math.ceil(firstMonth / 3);
  }

  if (selectedMonths.length === 0) {
    return `Q${quarter} ${year}`;
  }

  const monthNamesList = selectedMonths
    .sort((a, b) => a - b)
    .map(monthNum => MONTH_NAMES[monthNum - 1])
    .join(', ');

  return `Q${quarter} ${year} (${monthNamesList})`;
});

watch(() => filters.value.quarter, (newQuarter) => {
  if (newQuarter) {
    filters.value.months = [...QUARTER_MONTHS_MAP[newQuarter]];
  }
});

const onFilterShow = () => {
  if (window && window.structuredClone) {
    oldFilters = window.structuredClone(toRaw(filters.value));
  }
  else {
    try {
      oldFilters = JSON.parse(JSON.stringify(toRaw(filters.value)));
    }
    catch (err) {
      console.warn('[App] [RH-DASH-01] Cannot deep clone', (err as Error)?.name);
      oldFilters = {
        year: filters.value.year,
        quarter: filters.value.quarter,
        months: [...filters.value.months],
      };
    }
  }
};

const handleCancelFilter = () => {
  if (window && window.structuredClone) {
    filters.value = window.structuredClone(oldFilters);
  }
  else {
    try {
      filters.value = JSON.parse(JSON.stringify(oldFilters));
    }
    catch (err) {
      console.warn('[App] [RH-DASH-02] Cannot deep clone', (err as Error)?.name);
      filters.value = {
        year: oldFilters.year,
        quarter: oldFilters.quarter,
        months: [...oldFilters.months],
      };
    }
  }
};

function handleMonthChange(event: { checked: boolean; value: string | number | boolean; }) {
  const monthValue = Number(event.value);

  if (event.checked) {
    if (!filters.value.months.includes(monthValue)) {
      filters.value.months.push(monthValue);
    }
  }
  else {
    filters.value.months = filters.value.months.filter(m => m !== monthValue);
  }
}

function handleApplyFilter() {
  store.setFilters({
    year: filters.value.year,
    selected_month_numbers: filters.value.months,
  });

  lastSyncTime.value = new Date();
  updateRelativeTime();
}

function handleResetFilter() {
  filters.value = {
    year: currentYear,
    quarter: currentQuarter,
    months: getMonthsUpToNow(currentQuarter, currentMonth),
  };

  store.setFilters({
    year: filters.value.year,
    selected_month_numbers: filters.value.months,
  });

  lastSyncTime.value = new Date();
  updateRelativeTime();
}

async function handleSyncNow() {
  isSyncing.value = true;

  try {
    await queryClient.invalidateQueries();

    lastSyncTime.value = new Date();
    updateRelativeTime();
  }
  finally {
    isSyncing.value = false;
  }
}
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
