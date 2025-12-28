import { useApi } from "@/composables/api";

const baseAPI = "charges";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  pay: (data, params = {}) =>
    useApi().post(`/${baseAPI}-pay`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
