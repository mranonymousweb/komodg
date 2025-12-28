import { defineStore } from "pinia";
import { useToast } from "vue-toastification";
import Notif from "../components/elements/text-box/item-16.vue";

export const useCompareStore = defineStore("compare", () => {
  const compareIds = ref([]);

  const toast = useToast();

  const showCustomToast = (message, isAdd) => {
    toast(
      {
        component: Notif,
        props: {
          message: message,
          link: "/compare",
          isAdd,
        },
      },
      {
        timeout: 20000,
        closeOnClick: false,
        toastClassName: "custom-toast",
        position: "bottom-left",
      },
    );
  };

  const toggleId = (id) => {
    if (!id) return;

    const isIncluded = compareIds.value?.includes(id);

    if (isIncluded) {
      compareIds.value = compareIds.value.filter((item) => item !== id);
      showCustomToast("حذف شد", 0);
    } else {
      compareIds.value.push(id);
      showCustomToast("اضافه شد", 1);
    }
  };

  return {
    persist: true,
    compareIds,
    toggleId,
  };
});
