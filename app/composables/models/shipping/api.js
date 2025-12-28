import { useGlobalApi } from "@/composables/models/globalApi";

const model = "shipping";

/**
 * @typedef {Object} shippingApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingShipping - Indicates if shipping is loading
 * @property {Ref<Object>}    shipping - shipping data
 * @property {Ref<Array>}     shippings - shipping list
 * @property {Ref<number>}    shippingsPage - current page for shipping list (if it's noPaginated)
 * @property {Ref<number>}    shippingsPagesLength - shipping list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getShipping - get a single shipping
 * @property {function}       getShippings - get a list of shippings
 * @property {function}       getUserShippings - get a list shippings which are created by current user
 * @property {function}       getAllShippings - get a noPaginated list of shippings
 * @property {function}       createShipping - create a shipping
 * @property {function}       updateShipping - update a shipping
 * @property {function}       destroyShipping - delete a shipping
 */

/**
 * @returns {shippingApi} - An object with properties and functions based on the model
 */

export const useShippingApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
