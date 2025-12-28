import { useGlobalApi } from "@/composables/models/globalApi";

const model = "order";

/**
 * @typedef {Object} orderApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingOrder - Indicates if order is loading
 * @property {Ref<Object>}    order - order data
 * @property {Ref<Array>}     orders - order list
 * @property {Ref<number>}    ordersPage - current page for order list (if it's noPaginated)
 * @property {Ref<number>}    ordersPagesLength - order list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingOrder - set loading
 *
 * @property {function}       getOrder - get a single order
 * @property {function}       getOrders - get a list of orders
 * @property {function}       getUserOrders - get a list orders which are created by current user
 * @property {function}       getAllOrders - get a noPaginated list of orders
 * @property {function}       createOrder - create a order
 * @property {function}       updateOrder - update a order
 * @property {function}       destroyOrder - delete a order
 * @property {function}       finalizeOrder - finalize a order
 */

/**
 * @returns {orderApi} - An object with properties and functions based on the model
 */

export const useOrderApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
    finalizeOrder: async (data) => {
      const response = await modelApi.call("finalUpdate", data);

      if (response.failed) return;

      // modelApi.models.value = response.data

      return response;
    },
  };
};
