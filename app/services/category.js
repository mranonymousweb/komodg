import { useApi } from "@/composables/api";

const baseAPI = "categories";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  getWithType: (type, params = {}) =>
    useApi().get(`/${type}/${baseAPI}`, { params }),

  create: (data, params = {}) =>
    useApi().post(`/${baseAPI}/create`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}/update`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}/delete`, { params }),
};

export default {
  ...methods,
};
