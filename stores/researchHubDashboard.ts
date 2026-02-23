import { defineStore } from 'pinia';

export interface DashboardFilters {
  year: number;
  selected_month_numbers: number[];
}

export const useResearchHubDashboardStore = defineStore('researchHubDashboard', () => {
  // state
  const data = ref<Record<string, any> | undefined | null>({});

  const filters = ref<DashboardFilters>({
    year: new Date().getFullYear(),
    selected_month_numbers: [],
  });

  // methods (action)
  const setData = (value?: Record<string, any>) => {
    data.value = value;
  };

  const setFilters = (value: Partial<DashboardFilters>) => {
    filters.value = {
      ...filters.value,
      ...value,
    };
  };

  // computed - format filters for API consumption
  const filterParams = computed(() => ({
    year: filters.value.year,
    selected_month_numbers: filters.value.selected_month_numbers.join(','),
  }));

  // override methods
  const $reset = () => {
    data.value = {};
    filters.value = {
      year: new Date().getFullYear(),
      selected_month_numbers: [],
    };
  };

  return {
    data,
    filters,
    filterParams,
    setData,
    setFilters,
    $reset,
  };
});
