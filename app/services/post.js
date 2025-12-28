import { useApi } from "@/composables/api";

const baseAPI = "posts";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, {
      params,
      local: true,
    }),

  getPostCategory: (slug, params = {}) =>
    useApi().get(`/categories${slug ? `/${slug}/posts` : ""}`, {
      params,
      local: true,
    }),

  getPopular: (params = {}) =>
    useApi().get("/popular-posts", { params, local: true }),

  getRelatedPost: (slug, params = {}) =>
    useApi().get(`/related${slug ? `/${slug}/posts` : ""}`, {
      params,
      local: true,
    }),

  increaseView: (slug) => useApi().get(`/${baseAPI}-increase-view/${slug}`),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
