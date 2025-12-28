const baseAPI = "conversations";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/users-${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  createProductConversation: (data, params = {}) =>
    useApi().post("/create-conversation", data, { params }),

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),

  getChat: (data, params = {}) =>
    useApi().post(`/${baseAPI}-chat`, data, { params }),
};

export default {
  ...methods,
};
