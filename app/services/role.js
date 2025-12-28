import { useApi } from "@/composables/api";

const baseAPI = "roles";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  getPermissions: (role_id, params = {}) =>
    useApi().get(`/${baseAPI}/${role_id}/permissions`, { params }),

  destroyPermission: (role_id, permission_id, params = {}) =>
    useApi().get(`/${baseAPI}/${role_id}/permissions/${permission_id}`, {
      params,
    }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
