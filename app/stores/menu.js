import { defineStore } from "pinia";
import { useMenuApi } from "@/composables/models/menu/api";

export const useMenuStore = defineStore("menu", () => {
  const { menus, loadingMenu, getAllMenus } = useMenuApi();
  const lastRequestTime = useState("menuLastRequestTime", () => null);

  const getMenus = async (params = {}) => {
    const currentTime = Math.floor(Date.now() / 1000);
    if (lastRequestTime.value && currentTime - lastRequestTime.value < 10 * 60)
      return;

    const response = await getAllMenus({
      ...params,
      conditions: {
        parent_id: null,
      },
    });

    if (response.failed) {
      console.log(
        "error in getting menu",
        response.error?.response || response.error,
      );

      return;
    }

    setMenus(response.data, currentTime);

    return response;
  };

  const setMenus = (data, currentTime) => {
    if (!data) return;

    lastRequestTime.value = currentTime;

    menus.value = data.reduce(
      (obj, current) => ({ ...obj, [current.title]: current }),
      {},
    );
  };

  return {
    lastRequestTime,
    loadingMenu,
    menus,
    getMenus,
    setMenus,
  };
});
