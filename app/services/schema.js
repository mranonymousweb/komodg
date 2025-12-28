import { useApi } from "@/composables/api";

const baseAPI = "schema";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}/index${slug ? `/${slug}` : ""}`, { params }),

  create: (data, params = {}) =>
    useApi().post(`/${baseAPI}/create`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().post(`/${baseAPI}/${slug}/update`, data, { params }),
};

export default {
  ...methods,
};
