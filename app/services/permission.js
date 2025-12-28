import { useApi } from "@/composables/api";

const baseAPI = "permissions";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  bulkCreate: (data, params = {}) =>
    useApi().post(`/bulk/create/${baseAPI}`, data, { params }),

  bulkAssign: (data, params = {}) =>
    useApi().post(`/bulk/assign/${baseAPI}`, data, { params }),

  bulkDelete: (data, params = {}) =>
    useApi().post(`/bulk/delete/${baseAPI}`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
