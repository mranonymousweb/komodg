import { useApi } from "@/composables/api";

const baseAPI = "reserves";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  reserve: (data, params = {}) =>
    useApi().post("/reserve-product", data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),

  deletedReservation: (data, params = {}) =>
    useApi().post("/reject-reservation", data, { params }),

  confirmReservation: (data, params = {}) =>
    useApi().post("/accept-reservation", data, { params }),

  cancelReservation: (data, params = {}) =>
    useApi().post("/cancel-reservation", data, { params }),

  borrowProduct: (data, params = {}) =>
    useApi().post("/borrow-product", data, { params }),

  returnProduct: (data, params = {}) =>
    useApi().post("/return-product", data, { params }),

  returnReservation: (data, params = {}) =>
    useApi().post("/return-reservation", data, { params }),

  sendProduct: (data, params = {}) =>
    useApi().post("/send-product", data, { params }),

  createQuestion: (data, params = {}) =>
    useApi().get("/create-reservation-reviews-page", data, { params }),

  submitReviewQuestions: (data, params = {}) =>
    useApi().post("/create-reservation-reviews", data, { params }),

  payReservation: (data, params = {}) =>
    useApi().post("/pay-reservation", data, { params }),
};

export default {
  ...methods,
};
