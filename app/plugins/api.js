import { useCustomFetch } from "@/composables/api";

export default defineNuxtPlugin(() => {
  const { $api, cancelPendingRequests } = useCustomFetch();

  return {
    provide: {
      api: $api,
      cancelPendingRequests,
    },
  };
});
