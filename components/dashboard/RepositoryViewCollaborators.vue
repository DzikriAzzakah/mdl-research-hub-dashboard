<template>
  <section class="w-full flex gap-6">
    <section class="px-5 border border-solid border-gray-50 rounded-lg flex-1">
      <div class="w-full py-5 flex flex-col gap-1 border-b border-solid border-gray-50">
        <p class="text-gray-900 text-base font-medium">
          Most Active Contributors
        </p>
        <p class="text-gray-400 text-sm">
          Users with the highest research participation
        </p>
      </div>
      <CoreFetchSpinner
        v-if="isCollaboratorsLoading"
        class="text-normal text-gray-300 py-[10vh]"
      />
      <div
        v-else-if="isCollaboratorsError"
        class="w-full py-5 text-center"
      >
        <p class="text-sm text-red-500">
          Failed to Load Most Active Contributors data
        </p>
      </div>
      <div
        v-else
        class="w-full py-5"
      >
        <WebUiSmartTable
          v-model:sort="collaboratorsSort"
          :columns="collaboratorsColumns"
          :rows="collaboratorsData"
          :loading="isCollaboratorsLoading"
          :pagination="{
            currentPage: 1,
            perPage: 5,
            totalData: collaboratorsData.length,
            totalPages: 1,
          }"
          :enable-pagination="false"
          enable-numbering
        >
          <template #body-name="{ item }">
            <div class="flex items-center gap-3">
              <WebUiAvatar
                :src="item.avatar"
                :alt="item.full_name"
                :size="40"
                rounded="full"
              />
              <div class="flex flex-col">
                <span class="text-sm font-medium text-gray-700">{{ item.full_name }}</span>
                <span class="text-sm text-gray-400">{{ item.nik || '-' }}</span>
              </div>
            </div>
          </template>
          <template #body-repository_count="{ value }">
            <span class="text-sm text-gray-700">{{ value?.toLocaleString() }}</span>
          </template>
          <template #table-empty="{ show }">
            <WebUiEmptyState
              v-if="show"
              title="No Data Available"
              description="Data will appear here once new records are available."
              class="gap-5"
            >
              <template
                #empty-image
              >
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

    <section class="px-5 border border-solid border-gray-50 rounded-lg flex-1">
      <div class="w-full py-5 flex flex-col gap-1 border-b border-solid border-gray-50">
        <p class="text-gray-900 text-base font-medium">
          Most Viewed Repository
        </p>
        <p class="text-gray-400 text-sm">
          Repository documents with the highest views
        </p>
      </div>
      <CoreFetchSpinner
        v-if="isRepositoriesLoading"
        class="text-normal text-gray-300 py-[10vh]"
      />
      <div
        v-else-if="isRepositoriesError"
        class="w-full py-5 text-center"
      >
        <p class="text-sm text-red-500">
          Failed to load top repositories data
        </p>
      </div>
      <div
        v-else
        class="w-full py-5"
      >
        <WebUiSmartTable
          v-model:sort="repositoriesSort"
          :columns="repositoriesColumns"
          :rows="repositoriesData"
          :loading="isRepositoriesLoading"
          :pagination="{
            currentPage: 1,
            perPage: 5,
            totalData: repositoriesData.length,
            totalPages: 1,
          }"
          :enable-pagination="false"
          enable-numbering
        >
          <template #body-title="{ value }">
            <span class="text-sm text-gray-900 line-clamp-2">{{ value }}</span>
          </template>
          <template #body-view_count="{ value }">
            <span class="font-semibold text-gray-900">{{ value?.toLocaleString() }}</span>
          </template>
          <template #table-empty="{ show }">
            <WebUiEmptyState
              v-if="show"
              title="No Data Available"
              description="Data will appear here once new records are available."
              class="gap-5"
            >
              <template
                #empty-image
              >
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
  </section>
</template>

<script setup lang="ts">
import type { ISmartTableColumnData } from '@mydigilearn-saas/web-ui';
import { getTopCollaborators, getTopRepositories, type IGetTopCollaboratorsData, type IGetTopRepositoriesData } from '#researchHubDashboard/api/api';
import { QUERY_KEYS } from '#researchHubDashboard/config/constants';
import { useResearchHubDashboardStore } from '#researchHubDashboard/stores/researchHubDashboard';
import { useQuery } from '@tanstack/vue-query';

const store = useResearchHubDashboardStore();

const collaboratorsSort = ref({});
const repositoriesSort = ref({});

const collaboratorsColumns: ISmartTableColumnData<IGetTopCollaboratorsData>[] = [
  { key: 'name', label: 'Name', thClass: 'w-auto', tdClass: 'w-auto', sortable: false },
  { key: 'repository_count', label: 'Repository Count', thClass: 'w-auto', tdClass: 'w-auto', sortable: false },
];

const repositoriesColumns: ISmartTableColumnData<IGetTopRepositoriesData>[] = [
  { key: 'title', label: 'Research Name', thClass: 'w-full', tdClass: 'w-full', sortable: false },
  { key: 'view_count', label: 'Views', thClass: 'w-[120px]', tdClass: 'w-[120px]', sortable: false },
];

const collaboratorsQueryKey = computed(() => [
  QUERY_KEYS.TOP_COLLABORATORS,
  store.filters.year,
  store.filters.selected_month_numbers.join(','),
]);

const {
  data: collaboratorsResponse,
  isLoading: isCollaboratorsLoading,
  isError: isCollaboratorsError,
} = useQuery({
  queryKey: collaboratorsQueryKey,
  queryFn: async () => {
    const response = await getTopCollaborators(store.filterParams);
    return response.data;
  },
  enabled: computed(() => store.filters.selected_month_numbers.length > 0),
});

const collaboratorsData = computed(() => {
  return collaboratorsResponse.value?.contents || [];
});

const repositoriesQueryKey = computed(() => [
  QUERY_KEYS.TOP_REPOSITORIES,
  store.filters.year,
  store.filters.selected_month_numbers.join(','),
]);

const {
  data: repositoriesResponse,
  isLoading: isRepositoriesLoading,
  isError: isRepositoriesError,
} = useQuery({
  queryKey: repositoriesQueryKey,
  queryFn: async () => {
    const response = await getTopRepositories(store.filterParams);
    return response.data;
  },
  enabled: computed(() => store.filters.selected_month_numbers.length > 0),
});

const repositoriesData = computed(() => {
  return repositoriesResponse.value?.contents || [];
});
</script>
