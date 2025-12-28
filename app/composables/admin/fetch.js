import { onMounted } from "vue";
import { useServices } from "@/services";
import { getErrorText } from "@/constants/response-handler";
import { useToast } from "vue-toastification";
import { camelize } from "@/utils/string";

export function useAdminFetch(schema, skipAutoRequests = false) {
  const toast = useToast();

  const services = useServices();

  const blackList = [
    "media_id",
    "image_id",
    "video_id",
    "model_id",
    "parent_id",
  ];

  /**
   *
   * @param {string} key - specific key inside the schema (for example property_id)
   * @param {string} service
   * @param {object} [params] - request params which you want to set in your request
   * @param {string} [method] - service method which you want to call
   */
  const _getItems = async (key, service, params = {}, method = "get") => {
    if (!services[service] || !services[service][method]) {
      toast.error(`${getErrorText(628)} | ${key} | ${service}`);

      return;
    }

    try {
      if (schema[key] && !schema[key]?.loading) schema[key].loading = true;

      const response = await services[service][method](null, {
        noPaginate: true,
        ...params,
      });

      if (!schema[key]) return response.data;

      schema[key].items = response.data;
      schema[key].loading = false;

      return response.data;
    } catch {
      console.log("Error in _getItems:", key, service);
      if (schema[key]) schema[key].loading = false;
    }
  };

  onMounted(() => {
    if (skipAutoRequests) return;

    Object.keys(schema)
      .filter(
        (key) =>
          key.includes("_id") &&
          !blackList.includes(key) &&
          !schema[key].noFetch,
      )
      .forEach((key) => _getItems(key, camelize(key.replaceAll("_id", ""))));
  });

  return {
    _getItems,
  };
}
