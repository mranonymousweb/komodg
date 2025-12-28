import { useApi } from "@/composables/api";

const baseAPI = "pages";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, {
      params,
      local: true,
    }),

  getLandingProduct: (slug, params = {}) =>
    useApi().get("/products-landing-page", { params, local: true }),

  getProductsCategory: (params = {}) =>
    useApi().get("/category-details", { params, local: true }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),

  getProductPage: (params = {}) =>
    useApi().get("/create-product-page", { params, local: true }),
};

export default {
  ...methods,
};
