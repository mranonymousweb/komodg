<template>
  <client-only>
    <nuxt-loading-indicator
      class="ltr"
      height="5px"
      :color="colors?.primary || '#5143d0'"
    />
    <base-dialog-confirm>
      <!-- <elements-mega-menu-item-1
        v-if="$display.mdAndUp"
        class="d-none d-sm-block"
        :itemMenu="menuStore?.menus?.['منوی اصلی ']?.children"
      /> -->
      <div class="relative z-1 ">
        <common-header class="global-breakpoint mx-10" /><br/>
        <base-row no-gutters class="global-breakpoint h-100 md:border md:border-e-stone-100 mt-3">
          <base-col
            v-if="$display.mdAndUp"
            cols="12"
            md="4"
            lg="3"
            class="min-h-[600px] md:py-10 md:pl-2 md:pr-2"
          >
            <div class="md:relative md:h-full">
              <common-panel
                :panelItems="menuStore?.menus?.['پنل کاربری']?.children"
                class="top-[30px] min-h-[600px] md:sticky"
              />
            </div>
          </base-col>
          <base-col cols="12" md="8" lg="9" class="md:py-10 md:pl-3 md:pr-5">
            <slot />
          </base-col>
        </base-row>
        <common-footer />
      </div>
    </base-dialog-confirm>
  </client-only>
</template>

<script setup>
  import { colors } from "@/constants/colors";
  import { useMenuStore } from "@/stores/menu";
  import { useSettingStore } from "@/stores/setting";
  import { useUserStore } from "@/stores/user";

  definePageMeta({
    middleware: "dashboard",
  });

  const { $display } = useNuxtApp();

  const router = useRouter();
  const route = useRoute();

  const menuStore = useMenuStore();
  const settingStore = useSettingStore();
  const userStore = useUserStore();

  const renewStores = () => {
    settingStore.getSettings({
      server: false,
    });

    menuStore.getMenus({
      server: false,
    });
  };

  renewStores();

  watch(route, () => {
    renewStores();
    userStore.exitIfExpired();
  });

  watch(
    () => $display.smAndUp,
    (newWidth) => {
      if (newWidth && route.path.includes("/panel/dashboard/mobile")) {
        router.replace("/panel/dashboard");
      } else if (!newWidth && route.path.includes("/panel/dashboard")) {
        router.replace("/panel/dashboard/mobile");
      }
    },
  );

  onMounted(() => {
    setTimeout(() => {
      const path = route.path.endsWith("/")
        ? route.path.slice(0, -1)
        : route.path;

      if ($display.smAndDown && route.path == path)
        router.replace("/panel/dashboard/mobile");
    }, 100);
  });
</script>
