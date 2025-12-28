import { useApi } from "@/composables/api";

const baseAPI = "products";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  filter: (params = {}) =>
    useApi().get(`/filter-${baseAPI}`, { params, local: true }),

  showProduct: (code, params = {}) =>
    useApi().get(`/show-product${code ? `/${code}` : ""}`, {
      params,
      local: false,
    }),

  getFilterDataPage: (params = {}) =>
    useApi().get(`/filter-${baseAPI}-page`, { params, local: true }),

  getRelated: (slug, params = {}) =>
    useApi().get(`/${baseAPI}-related${slug ? `/${slug}` : ""}`, { params }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  createProduct: (data, params = {}) =>
    useApi().post("/create-product", data, { params }),

  edit: (code, data, params = {}) =>
    useApi().put(`/update-product/${code}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),

  getUsersProducts: (params = {}) =>
    useApi().get(`/users-${baseAPI}`, { params }),
};

export default {
  ...methods,
};
