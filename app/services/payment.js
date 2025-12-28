import { useApi } from "@/composables/api";

const baseAPI = "payments";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  getType: (slug, params = {}) =>
    useApi().get(`/pay/types${slug ? `/${slug}` : ""}`, { params }),

  getReservation: (slug, params = {}) =>
    useApi().get(`/reservation-payments${slug ? `/${slug}` : ""}`, { params }),

  payHrPrice: (params = {}) => useApi().post("/hr-fast-pay", params),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
