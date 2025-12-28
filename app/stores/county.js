import { useCountyApi } from "@/composables/models/county/api";
import { defineStore } from "pinia";

export const useCountyStore = defineStore("county", () => {
  const { counties, loadingCounty, getAllCounties } = useCountyApi();

  const getCounties = async () => {
    if (counties.value.length) return { data: counties.value };

    const response = await getAllCounties({ server: false });

    return response;
  };

  const _selectedCounty = useCookie("selectedCounty");

  const selectedCounty = computed({
    get() {
      return _selectedCounty.value;
    },
    set(val) {
      _selectedCounty.value = val;
    },
  });

  return {
    persist: true,
    selectedCounty,
    loadingCounty,
    counties,
    getCounties,
  };
});
