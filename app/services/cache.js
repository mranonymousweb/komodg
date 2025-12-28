const baseAPI = "cache";

const methods = {
  get: () => useApi().get(`/${baseAPI}`, { local: true }),

  destroy: (key) => useApi().delete(`/${baseAPI}/${key}`, { local: true }),
};

export default {
  ...methods,
};
