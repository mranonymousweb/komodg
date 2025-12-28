import Constants from "@/constants/global-constants";

export const clearCache = (keys) => {
  if (Array.isArray(keys)) keys.forEach((key) => clearNuxtData(key));
  else if (typeof keys === "string") clearNuxtData(keys);
  else clearNuxtData(() => true);
};

export const useCustomFetch = () => {
  const baseURL = useRuntimeConfig().public.baseUrlFa;

  let pendingRequests = [];

  const addPendingRequest = (request) => {
    pendingRequests.push(request);
  };

  const removePendingRequest = ({ request }) => {
    pendingRequests = pendingRequests.filter((req) => req.request !== request);
  };

  const cancelPendingRequests = () => {
    console.log("cancelPendingRequests", pendingRequests);
    // pendingRequests.forEach((req) => req.controller?.abort?.());
    // pendingRequests = [];
  };

  const beforeRequest = (options) => {
    const token = useCookie(`${Constants.STORE_KEY}-token`);
    const headers = options.headers || {};

    if (token.value && !headers.authorization)
      headers.authorization = `Bearer ${token.value.token}`;

    if (options.method === "PATCH" || options.method === "PUT") {
      if (options.body instanceof FormData)
        options.body.append("_method", options.method);
      else if (typeof options.body === "object")
        options.body._method = options.method;

      options.method = "POST";
    }

    return headers;
  };

  const generateConfigs = () => ({
    timeout: 60000,
    onRequest: (request) => {
      if (!request.options?.local) request.options.baseURL = baseURL;
      else delete request.options.baseURL;

      const headers = beforeRequest(request.options);
      const controller = new AbortController();
      request.options.signal = controller.signal;
      request.controller = controller;
      request.options.headers = { ...request.options.headers, ...headers };
      addPendingRequest(request);
    },
    onRequestError: (error) => {
      removePendingRequest(error.request);

      return error;
    },
    onResponse: (request) => {
      removePendingRequest(request);

      return request.response;
    },
    onResponseError: async (error) => {
      removePendingRequest(error.request);

      if (error?.response?.status === 401) {
        const token = useCookie(`${Constants.STORE_KEY}-token`);
        token.value = null;

        if (error.request.headers?.authorization)
          delete error.request.headers?.authorization;

        const router = useRouter();
        await router.replace("/");
      }

      return error;
    },
  });

  return {
    $api: $fetch.create({
      ...generateConfigs(),
    }),
    cancelPendingRequests,
  };
};

export const useApi = () => {
  const { $api } = useNuxtApp();

  const generateResponse = (response) => {
    if (toValue(response.status) == "error") {
      const error = toValue(response.error);

      const errorMessage =
        error?.data?.message ||
        error?.message ||
        "An unexpected error occurred";

      console.log("error", error);

      throw {
        statusCode: error?.statusCode || 500,
        statusMessage: errorMessage,
        data: error?.data,

        response: {
          data: error.data,
          message: errorMessage,
        },

        execute: response.execute,
        pending: response.pending,
        refresh: response.refresh,
        clear: response.clear,
      };
    }

    return {
      data: toRaw(response.data?.value || {}),
      status: response.status?.value || "",
      error: response.error?.value || "",

      execute: response.execute,
      pending: response.pending,
      refresh: response.refresh,
      clear: response.clear,
    };
  };

  const generateCacheKey = (key, method, query = {}) => {
    const config = useRuntimeConfig();

    const version =
      config.public.VERSION || require("../package.json").version || method;

    const inlineKey = `${key}?v=${version}&${
      Object.keys(query).length ? JSON.stringify(query) : ""
    }`;

    const counter = useState(inlineKey, () => "server");

    if (import.meta.client) {
      if (counter.value == "server") counter.value = 0;
      else counter.value++;
    }

    const count = typeof counter.value === "number" ? counter.value : 0;

    return `${inlineKey}${count}`;
  };

  const getConfig = (method, url, { body, ...options } = {}) => {
    const runtimeConfig = useRuntimeConfig();

    const isLocal = options.local && Constants.SSR;

    const fetchUrl = isLocal
      ? `/api${url}`
      : runtimeConfig.public.baseUrlFa + url;

    const key = generateCacheKey(options.key || url, method, options?.params);

    return {
      url: fetchUrl,
      options: {
        ...options,
        method: method.toUpperCase(),
        key,
        $fetch: $api,
        server: options?.params?.server ?? options?.server ?? true,
        retry: false,
        dedupe: "defer",
        responseType: options.responseType ?? "json",
        lazy: options?.params?.lazy ?? false,
        body,
      },
    };
  };

  return {
    get: async (url, options = {}) => {
      const config = getConfig("GET", url, options);

      const response = await useFetch(config.url, config.options);

      return generateResponse(response);
    },
    post: async (url, body = new FormData(), options = {}) => {
      const config = getConfig("POST", url, {
        ...options,
        body,
      });

      const response = await useFetch(config.url, config.options);

      return generateResponse(response);
    },
    put: async (url, body, options = {}) => {
      const config = getConfig("PUT", url, {
        ...options,
        body,
      });

      const response = await useFetch(config.url, config.options);

      return generateResponse(response);
    },
    patch: async (url, body, options = {}) => {
      const config = getConfig("PATCH", url, {
        ...options,
        body,
      });

      const response = await useFetch(config.url, config.options);

      return generateResponse(response);
    },
    delete: async (url, options = {}) => {
      const config = getConfig("DELETE", url, options);

      const response = await useFetch(config.url, config.options);

      return generateResponse(response);
    },
  };
};
