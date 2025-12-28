<template>
  <div class="overflow-clip">
    <nuxt-loading-indicator
      class="rtl"
      :height="5"
      :color="colors?.primary || '#5143d0'"
    />
    <base-dialog-confirm>
      <!-- class="global-breakpoint" -->
      <common-header />
      <!-- class="global-breakpoint"  -->
      <div class="mx-auto min-h-[60vh] max-w-[1600px]">
        <slot />
      </div>
      <!-- class="px-4 sm:px-10 md:px-16" -->
      <common-footer />
    </base-dialog-confirm>
  </div>
</template>

<script setup>
  import { colors } from "@/constants/colors";
  import Constants from "@/constants/global-constants";
  import { useMenuStore } from "@/stores/menu";
  import { useSettingStore } from "@/stores/setting";
  import { useUserStore } from "@/stores/user";

  const { $cancelPendingRequests } = useNuxtApp();

  const route = useRoute();
  const settingStore = useSettingStore();
  const menuStore = useMenuStore();
  const userStore = useUserStore();

  await callOnce(async () => {
    console.time("layout_requests");
    await Promise.all([settingStore.getSettings(), menuStore.getMenus()]);
    console.timeEnd("layout_requests");
  });

  useSeoMeta({
    ogSiteName: () => Constants.WEBSITE_TITLE,
    ogImage: () => `${Constants.WEBSITE_URL}/logo.png`,
  });

  useSchemaOrg([
    defineOrganization({
      name: Constants.WEBSITE_TITLE,
      logo: "/logo.png",
      sameAs:
        menuStore.menus?.["شبکه های اجتماعی"]?.map((item) => item.url) || [],
    }),
  ]);

  watch(route, (_, old) => {
    if (!old) return;

    settingStore.getSettings();
    $cancelPendingRequests();
    userStore.exitIfExpired();
  });

  onMounted(() => {
    userStore.exitIfExpired();
  });
</script>
