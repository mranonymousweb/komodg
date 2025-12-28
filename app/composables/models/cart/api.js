import { useGlobalApi } from "@/composables/models/globalApi";

const model = "cart";

/**
 * @typedef {Object} cartApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingCart - Indicates if cart is loading
 * @property {Ref<Object>}    cart - cart data
 * @property {Ref<Array>}     carts - cart list
 * @property {Ref<number>}    cartsPage - current page for cart list (if it's noPaginated)
 * @property {Ref<number>}    cartsPagesLength - cart list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingCart - set loading
 *
 * @property {function}       getCart - get a single cart
 * @property {function}       getCarts - get a list of carts
 * @property {function}       getUserCarts - get a list carts which are created by current user
 * @property {function}       getAllCarts - get a noPaginated list of carts
 * @property {function}       createPayCart - create a pay cart
 * @property {function}       createCart - create a cart
 * @property {function}       updateCart - update a cart
 * @property {function}       destroyCart - delete a cart
 */

/**
 * @returns {cartApi} - An object with properties and functions based on the model
 */

export const useCartApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,

    createPayCart: async (slug) => {
      const response = await modelApi.call("pay", slug, {});

      if (response.failed) return response;

      modelApi.cart.value = response.data;

      return response;
    },
  };
};
