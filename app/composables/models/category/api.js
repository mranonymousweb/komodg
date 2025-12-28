import { useGlobalApi } from "@/composables/models/globalApi";

const model = "category";

/**
 * @typedef {Object} categoryApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingCategory - Indicates if category is loading
 * @property {Ref<Object>}    category - category data
 * @property {Ref<Array>}     categories - category list
 * @property {Ref<number>}    categoriesPage - current page for category list (if it's noPaginated)
 * @property {Ref<number>}    categoriesPagesLength - category list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingCategory - set loading
 *
 * @property {function}       getCategory - get a single category
 * @property {function}       getCategories - get a list of categories
 * @property {function}       getUserCategories - get a list categories which are created by current user
 * @property {function}       getAllCategories - get a noPaginated list of categories
 * @property {function}       createCategory - create a category
 * @property {function}       updateCategory - update a category
 * @property {function}       destroyCategory - delete a category
 * @property {function}       getCategoryType - get categories type
 */

/**
 * @returns {categoryApi} - An object with properties and functions based on the model
 */

export const useCategoryApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,

    getCategoryType: async (type, params = {}) => {
      const response = await modelApi.call("getWithType", type, params);

      if (response.failed) return;

      modelApi.categories.value = response.data?.data || response.data;

      return response;
    },
  };
};
