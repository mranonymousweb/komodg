import { useGlobalApi } from "@/composables/models/globalApi";

const model = "cache";

/**
 * @typedef {Object} cacheApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingCache - Indicates if cache is loading
 * @property {Ref<Array>}     caches - cache list
 *
 * METHODS =>
 * @property {function}       getAllCaches - get a noPaginated list of caches
 * @property {function}       destroyCache - delete a cache
 */

/**
 * @returns {cacheApi} - An object with properties and functions based on the model
 */

export const useCacheApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
