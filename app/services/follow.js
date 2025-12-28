import { useApi } from "@/composables/api";

const baseAPI = "follows";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  getIsFollowed: (params = {}) => useApi().get("/is-followed", { params }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),
  toggleFollowed: (data, params = {}) =>
    useApi().post("/toggle-follow", data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
