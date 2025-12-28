import { useGlobalApi } from "@/composables/models/globalApi";

const model = "attributeCategory";

/**
 * @typedef {Object} attributeCategoryApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingAttributeCategory - Indicates if attributeCategory is loading
 * @property {Ref<Object>}    attributeCategory - attributeCategory data
 * @property {Ref<Array>}     attributeCategories - attributeCategory list
 * @property {Ref<number>}    attributeCategoriesPage - current page for attributeCategory list (if it's noPaginated)
 * @property {Ref<number>}    attributeCategoriesPagesLength - attributeCategory list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingAttributeCategory - set loading
 *
 * @property {function}       getAttributeCategory - get a single attributeCategory
 * @property {function}       getAttributeCategories - get a list of attributeCategories
 * @property {function}       getUserAttributeCategories - get a list attributeCategories which are created by current user
 * @property {function}       getAllAttributeCategories - get a noPaginated list of attributeCategories
 * @property {function}       createAttributeCategory - create a attributeCategory
 * @property {function}       updateAttributeCategory - update a attributeCategory
 * @property {function}       destroyAttributeCategory - delete a attributeCategory
 */

/**
 * @returns {attributeCategoryApi} - An object with properties and functions based on the model
 */

export const useAttributeCategoryApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
