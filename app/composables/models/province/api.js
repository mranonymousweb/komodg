import { useGlobalApi } from "@/composables/models/globalApi";

const model = "province";

/**
 * @typedef {Object} provinceApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingProvince - Indicates if province is loading
 * @property {Ref<Object>}    province - province data
 * @property {Ref<Array>}     provinces - province list
 * @property {Ref<number>}    provincesPage - current page for province list (if it's noPaginated)
 * @property {Ref<number>}    provincesPagesLength - province list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingProvince - set loading
 *
 * @property {function}       getProvince - get a single province
 * @property {function}       getProvinces - get a list of provinces
 * @property {function}       getUserProvinces - get a list provinces which are created by current user
 * @property {function}       getAllProvinces - get a noPaginated list of provinces
 * @property {function}       createProvince - create a province
 * @property {function}       updateProvince - update a province
 * @property {function}       destroyProvince - delete a province
 */

/**
 * @returns {provinceApi} - An object with properties and functions based on the model
 */

export const useProvinceApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
