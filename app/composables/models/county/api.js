import { useGlobalApi } from "@/composables/models/globalApi";

const model = "county";

/**
 * @typedef {Object} countyApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingCounty - Indicates if county is loading
 * @property {Ref<Object>}    county - county data
 * @property {Ref<Array>}     counties - county list
 * @property {Ref<number>}    countiesPage - current page for county list (if it's noPaginated)
 * @property {Ref<number>}    countiesPagesLength - county list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingCounty - set loading
 *
 * @property {function}       getCounty - get a single county
 * @property {function}       getCounties - get a list of counties
 * @property {function}       getUserCounties - get a list counties which are created by current user
 * @property {function}       getAllCounties - get a noPaginated list of counties
 * @property {function}       createCounty - create a county
 * @property {function}       updateCounty - update a county
 * @property {function}       destroyCounty - delete a county
 * @property {function}       getCountiesCustom - list of counties
 */

/**
 * @returns {countyApi} - An object with properties and functions based on the model
 */

export const useCountyApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
    getCountiesCustom: async (data, params) => {
      // NOTE: created because that default api doesn't work => counties:[] ! (Kiumarsi)
      const response = await modelApi.call("get", data, params);

      if (response.failed) return;

      modelApi.counties.value = response.data;

      return response;
    },
  };
};
