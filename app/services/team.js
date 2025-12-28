import { useApi } from "@/composables/api";

const baseAPI = "teams";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  getTeamUsers: () => useApi().get("/teams-users"),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
