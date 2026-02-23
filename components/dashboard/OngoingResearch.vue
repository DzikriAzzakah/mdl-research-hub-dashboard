<template>
  <section class="px-5 border border-solid border-gray-50 rounded-lg w-full">
    <div class="w-full py-5 flex flex-col gap-1 border-b border-solid border-gray-50">
      <p class="text-gray-900 text-base font-medium">
        Ongoing Research
      </p>
      <p class="text-gray-400 text-sm">
        List of research currently in progress
      </p>
    </div>
    <div class="w-full py-5">
      <WebUiSmartTable
        v-model:sort="tableSort"
        :columns="tableColumns"
        :rows="tableData"
        :loading="isLoading"
        :pagination="pagination"
        enable-numbering
        stickyheader
        can-change-per-page
        @update:per-page="perPage = $event as number"
        @update:page="handlePage"
      >
        <template #body-title="{ value }">
          <span class="text-sm text-gray-900 line-clamp-2">{{ value }}</span>
        </template>
        <template #body-current_step="{ value }">
          {{ getPhaseLabel(value) }}
        </template>
        <template #body-duration_days="{ value }">
          <span class="text-sm text-gray-900">{{ value }} days</span>
        </template>
        <template #body-contributors="{ item }">
          <div class="flex items-center -space-x-2">
            <WebUiAvatar
              v-for="(contributor, index) in item.contributors.slice(0, MAX_CONTRIBUTORS_DISPLAY)"
              :key="index"
              v-tooltip="contributor.full_name"
              :src="contributor.picture"
              :alt="contributor.full_name"
              fallback="initials"
              :size="32"
              rounded="full"
              class="ring-2 ring-white"
            />
            <div
              v-if="item.contributors.length > MAX_CONTRIBUTORS_DISPLAY"
              class="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 text-gray-700 text-xs font-semibold ring-2 ring-white"
            >
              +{{ item.contributors.length - MAX_CONTRIBUTORS_DISPLAY }}
            </div>
          </div>
        </template>
        <template #table-empty="{ show }">
          <WebUiEmptyState
            v-if="show"
            title="No Ongoing Research"
            description="Data will appear here once new records are available."
            class="gap-5"
          >
            <template #empty-image>
              <div class="text-gray-300 border border-gray-50 p-4 rounded-[0.625rem]">
                <img
                  alt="Brand"
                  src="/brand/logo-mini.svg"
                  class="max-h-[32px] max-w-[26px]"
                >
              </div>
            </template>
          </WebUiEmptyState>
        </template>
      </WebUiSmartTable>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { ISmartTableColumnData, ISmartTableSortData } from '@mydigilearn-saas/web-ui';
import { getOngoingResearch, type IGetOngoingResearchData } from '#researchHubDashboard/api/api';
import { DEFAULT_PER_PAGE, MAX_CONTRIBUTORS_DISPLAY, QUERY_KEYS } from '#researchHubDashboard/config/constants';
import { useResearchHubDashboardStore } from '#researchHubDashboard/stores/researchHubDashboard';
import { getWorkflowPhaseLabel } from '#researchHubDashboard/utils/utils';
import { useQuery } from '@tanstack/vue-query';

const store = useResearchHubDashboardStore();

const currentPage = ref<number>(1);
const perPage = ref<number>(DEFAULT_PER_PAGE);
const totalData = ref<number>(0);
const totalPages = ref<number>(0);
const tableSort = ref<ISmartTableSortData>({});

const tableColumns: ISmartTableColumnData<IGetOngoingResearchData>[] = [
  { key: 'title', label: 'Research Title', thClass: 'w-[400px]', tdClass: 'w-[400px]', sortable: true },
  { key: 'current_step', label: 'Phase', thClass: 'w-[140px]', tdClass: 'w-[140px]', sortable: true },
  { key: 'duration_days', label: 'Duration', thClass: 'w-[140px]', tdClass: 'w-[140px]', sortable: true },
  { key: 'contributors', label: 'Contributors', thClass: 'w-[200px]', tdClass: 'w-[200px]', sortable: false },
];

const queryKey = computed(() => [
  QUERY_KEYS.ONGOING_RESEARCH,
  store.filters.year,
  store.filters.selected_month_numbers.join(','),
  currentPage.value,
  perPage.value,
  tableSort.value,
]);

const { data: response, isLoading } = useQuery({
  queryKey,
  queryFn: async () => {
    const params: Record<string, any> = {
      ...store.filterParams,
      page: currentPage.value,
      page_size: perPage.value,
      sort: Object.keys(tableSort.value)
        .map(key => `${key}-${tableSort.value[key]}`)
        .join(',') || undefined,
    };

    const res = await getOngoingResearch(params);

    if (res?.data?.pagination) {
      totalData.value = res.data.pagination.total_data || 0;
      totalPages.value = res.data.pagination.total_pages || 1;
    }

    return res.data;
  },
  enabled: computed(() => store.filters.selected_month_numbers.length > 0),
});

const tableData = computed(() => {
  return response.value?.contents || [];
});

const pagination = computed(() => {
  return {
    currentPage: currentPage.value,
    perPage: perPage.value,
    totalData: totalData.value,
    totalPages: totalPages.value,
  };
});

function getPhaseLabel(phase: string): string {
  return getWorkflowPhaseLabel(phase);
}

function handlePage(page: number) {
  currentPage.value = page;
}
</script>
