import { useApi } from "@/composables/api";

const baseAPI = "wishlists";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  create: (data, params = {}) =>
    useApi().post("/like-unlike", data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),

  destroyType: (slug, type, params = {}) =>
    useApi().delete(`/${baseAPI}/${type}/${slug}`, { params }),
};

export default {
  ...methods,
};
