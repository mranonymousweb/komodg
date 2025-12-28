import { useApi } from "@/composables/api";

const baseAPI = "user";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),
  getProfile: (code, params = {}) =>
    useApi().get(`/profile${code ? `/${code}` : ""}`, { params }),

  getPermissions: (params = {}) =>
    useApi().get(`/${baseAPI}/permissions`, { params }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  recovery: (data, params = {}) =>
    useApi().post("/forget-password", data, {
      params,
    }),

  login: (data, params = {}) => useApi().post("/login", data, { params }),

  register: (data, params = {}) => useApi().post("/register", data, { params }),

  update: (data, slug, params = {}) =>
    useApi().put(`/${baseAPI}s/${slug}`, data, { params }),

  uploadVoice: (data) => useApi().post("/users-verification", data),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),

  googleRedirect: (params = {}) =>
    useApi().get("/auth/google/redirect", { params }),

  googleCallback: (data, params = {}) =>
    useApi().post("/auth/google/callback", data, { params }),
};

export default {
  ...methods,
};
