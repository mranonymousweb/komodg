import { useGlobalApi } from "@/composables/models/globalApi";

const model = "product";

/**
 * @typedef {Object} productApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingProduct - Indicates if product is loading
 * @property {Ref<Object>}    product - product data
 * @property {Ref<Array>}     products - product list
 * @property {Ref<Array>}     relatedProducts - related product list
 * @property {Ref<number>}    productsPage - current page for product list (if it's noPaginated)
 * @property {Ref<number>}    productsPagesLength - product list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingProduct - set loading
 *
 * @property {function}       getProduct - get a single product
 * @property {function}       getProducts - get a list of products
 * @property {function}       getUserProducts - get a list products which are created by current user
 * @property {function}       getAllProducts - get a noPaginated list of products
 * @property {function}       createProduct - create a product
 * @property {function}       updateProduct - update a product
 * @property {function}       destroyProduct - delete a product
 * @property {function}       getRelatedProduct - get a related products
 * @property {function}       filterProducts - filter products
 * @property {function}       getUsersProducts - user products
 * @property {function}       showProduct - show a product by it's code
 * @property {function}       getFilterProducts - filter products
 * @property {function}       createProductCustom - filter products
 */

/**
 * @returns {productApi} - An object with properties and functions based on the model
 */

export const useProductApi = () => {
  const modelApi = useGlobalApi(model);
  const relatedProducts = ref([]);
  const filterProducts = ref([]);

  return {
    ...modelApi,

    filterProducts,
    relatedProducts,

    getRelatedProduct: async (slug) => {
      const response = await modelApi.call("getRelated", slug);

      if (response.failed) return response;

      relatedProducts.value = response.data;

      return response;
    },
    getFilterProducts: async (params) => {
      const response = await modelApi.call("filter", params);

      if (response.failed) return response;

      modelApi.products.value = response.data.data;
      modelApi.productsPagesLength.value = response.data?.last_page;

      return response;
    },
    createProductCustom: async (params) => {
      const response = await modelApi.call("createProduct", params);

      if (response.failed) return response;

      showMessage(1012);

      return response;
    },

    getUsersProducts: async () => {
      const response = await modelApi.call("getUsersProducts");

      if (response.failed) return response;

      modelApi.products.value = response.data;
    },

    showProduct: async (code) => {
      const response = await modelApi.call("showProduct", code);

      if (response.failed) return response;

      modelApi.product.value = response.data;

      return response;
    },

    editProduct: async (code, params) => {
      const response = await modelApi.call("edit", code, params);

      if (response.failed) return response;

      showMessage(1012);

      return response;
    },

    getFilterDataPage: async (params) => {
      const response = await modelApi.call("getFilterDataPage", params);

      if (response.failed) return response;

      filterProducts.value = response.data;

      return response;
    },
  };
};
