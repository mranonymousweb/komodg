import { useApi } from "@/composables/api";

const baseAPI = "notifications";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, {
      params,
    }),

  getUser: (params = {}) => useApi().get(`/${baseAPI}`, { params }),

  read: (id, data, params = {}) =>
    useApi().post(`/${baseAPI}/read`, data, {
      params: {
        ...params,
        notification: id,
      },
    }),
};

export default {
  ...methods,
};
