import { defineStore } from "pinia";
import { useSettingApi } from "@/composables/models/setting/api";

export const useSettingStore = defineStore("setting", () => {
  const { settings, loadingSetting, getAllSettings } = useSettingApi();
  const lastRequestTime = useState("settingLastRequestTime", () => null);

  const getSettings = async (params = {}) => {
    const currentTime = Math.floor(Date.now() / 1000);
    if (lastRequestTime.value && currentTime - lastRequestTime.value < 1 * 60)
      return;

    const response = await getAllSettings(params);

    if (response.failed) {
      console.log("error in getting settings", response.error);

      return;
    }

    setSettings(response.data, currentTime);

    return response.data;
  };

  const setSettings = (data, currentTime) => {
    if (!data) return;

    lastRequestTime.value = currentTime;

    settings.value = data.reduce(
      (obj, current) => ({
        ...obj,
        [current.key]:
          Array.isArray(current.value) && current.value.length == 1
            ? current.value[0]
            : current.value,
      }),
      {},
    );
  };

  return {
    lastRequestTime,
    loadingSetting,
    settings,
    getSettings,
    setSettings,
  };
});
