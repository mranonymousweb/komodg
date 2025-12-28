import { useGlobalApi } from "@/composables/models/globalApi";

const model = "search";

/**
 * @typedef {Object} searchApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingSearch - Indicates if search is loading
 * @property {Ref<Object>}    search - search data
 * @property {Ref<Array>}     searches - search list
 * @property {Ref<number>}    searchesPage - current page for search list (if it's noPaginated)
 * @property {Ref<number>}    searchesPagesLength - search list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getSearch - get a single search
 * @property {function}       getSearches - get a list of searches
 * @property {function}       getUserSearches - get a list searches which are created by current user
 * @property {function}       getAllSearches - get a noPaginated list of searches
 * @property {function}       createSearch - create a search
 * @property {function}       updateSearch - update a search
 * @property {function}       destroySearch - delete a search
 */

/**
 * @returns {searchApi} - An object with properties and functions based on the model
 */

export const useSearchApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
