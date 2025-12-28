import { useApi } from "@/composables/api";

const baseAPI = "settings";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, {
      params,
      local: true,
    }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}${slug ? `/${slug}` : ""}`, data, { params }),

  updateMultiple: (data, params = {}) =>
    useApi().post(`multiple/${baseAPI}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
