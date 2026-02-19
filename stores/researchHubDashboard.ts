import { defineStore } from 'pinia';

export const useResearchHubDashboardStore = defineStore('researchHubDashboard', () => {
  // state
  const data = ref<Record<string, any> | undefined | null>({});

  // methods (action)
  const setData = (value?: Record<string, any>) => {
    data.value = value;
  };

  // override methods
  const $reset = () => {
    data.value = {};
  };

  return {
    data,
    setData,
    $reset,
  };
});
