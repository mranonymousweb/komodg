import { defineStore } from "pinia";

export const useGlobalStore = defineStore("global", () => {
  const share = ref({
    visible: false,
    text: "",
    url: "",
  });

  const setShareMetaData = ({ visible, text, url }) => {
    share.value = {
      visible,
      text: text ?? "",
      url: url ?? "",
    };
  };

  return {
    // persist: true,

    share,
    setShareMetaData,
  };
});
