import { useApi } from "@/composables/api";

const baseAPI = "likes";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  toggleLike: (slug, type, params = {}) =>
    useApi().post("/like-unlike", slug, type, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
