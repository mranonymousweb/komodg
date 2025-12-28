import { useApi } from "@/composables/api";

const baseAPI = "media";

const methods = {
  get: (slug, params = {}) =>
    useApi().get(`/${baseAPI}${slug ? `/${slug}` : ""}`, { params }),

  create: (data, params = {}) => useApi().post(`/${baseAPI}`, data, { params }),

  upload: (file, params = {}, onUploadProgress = null) => {
    const data = new FormData();
    data.append("file", file);

    return useApi().post("/upload-file", data, { params, onUploadProgress });
  },

  update: (data, slug, params = {}) =>
    useApi().patch(`/${baseAPI}/${slug}`, data, { params }),

  destroy: (slug, params = {}) =>
    useApi().delete(`/${baseAPI}/${slug}`, { params }),
};

export default {
  ...methods,
};
