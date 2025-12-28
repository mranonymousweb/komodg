import { useGlobalApi } from "@/composables/models/globalApi";

const model = "compare";

/**
 * @typedef {Object} compareApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingCompare - Indicates if compare is loading
 * @property {Ref<Object>}    compare - compare data
 * @property {Ref<Array>}     compares - compare list
 * @property {Ref<number>}    comparesPage - current page for compare list (if it's noPaginated)
 * @property {Ref<number>}    comparesPagesLength - compare list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getCompare - get a single compare
 * @property {function}       getCompares - get a list of compares
 * @property {function}       getUserCompares - get a list compares which are created by current user
 * @property {function}       getAllCompares - get a noPaginated list of compares
 * @property {function}       createCompare - create a compare
 * @property {function}       updateCompare - update a compare
 * @property {function}       destroyCompare - delete a compare
 * @property {function}       createProductsCompare 

/**
 * @returns {compareApi} - An object with properties and functions based on the model
 */

export const useCompareApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
    createProductsCompare: async (data, params) => {
      const response = await modelApi.call(
        "createProductsCompare",
        data,
        params,
      );

      if (response.failed) return response;

      modelApi.compares.value = response.data;

      return response;
    },
  };
};
