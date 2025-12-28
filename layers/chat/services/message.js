const baseAPI = "messages";

const methods = {
  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),

  getMessages: (id, params = {}) =>
    useApi().get(`/conversations-messages/${id}`, { params }),
};

export default {
  ...methods,
};
