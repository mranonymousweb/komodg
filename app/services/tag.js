import { useApi } from "@/composables/api";

const baseAPI = "tags";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}/index${slug ? `/${slug}` : ""}`, { params }),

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
