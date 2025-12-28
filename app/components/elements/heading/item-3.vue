<template>
  <div>
    <div
      class="flex h-[49px] w-full items-center justify-between rounded-[12px] bg-primary text-white"
    >
      <div class="flex items-center px-4">
        <div>
          <nuxt-icon
            v-if="currentMenuItem?.icon || icon"
            width="18px"
            height="18px"
            class="brightness-[2] invert filter"
            :src="currentMenuItem?.icon || icon || ''"
          />
        </div>
        <p class="mr-2 text-[12px] font-normal md:text-[16px]">
          {{ currentMenuItem?.title || title || "" }}
        </p>
      </div>
      <base-btn
        v-if="hasBackBtn"
        class="ml-4 h-auto w-[18px] text-white"
        icon="mdi:arrow-left"
        size="md"
        @click="backBtn"
      />
    </div>
  </div>
  <!-- <div
    v-else
    class="relative w-full bg-cover bg-no-repeat flex flex-col justify-between min-h-[130px] md:min-h-[100px] md:pb-[30%] rounded-[12px]"
  >
    <div class="flex items-center justify-between w-full p-2">
      <nuxt-link to="/">
        <base-img
          class="mr-2"
          width="65px"
          height="24px"
          :src="settingStore.settings?.setting_logo_header"
        />
      </nuxt-link>
      <base-btn
        variant="text"
        class="p-0"
        icon="mdi-arrow-left"
        @click="backBtn"
      />
    </div>
    <div class="flex items-center justify-items-center mt-3 text-white">
      <div class="mx-1 mt-1">
        <base-img
          width="18px"
          height="18px"
          class="filter contrast-100 brightness-[0.8]"
          :src="currentMenuItem?.icon"
        />
      </div>
      <p class="mr-1 text-[14px] font-bold text-primary">
        {{ currentMenuItem?.title || "" }}
      </p>
      <slot />
    </div>
  </div> -->
</template>

<script setup>
  import { useMenuStore } from "@/stores/menu";
  //   import { useSettingStore } from "@/stores/setting";

  const emit = defineEmits(["goBack"]);

  defineProps({
    hasBackBtn: {
      type: Boolean,
      default: true,
    },
    title: {
      type: String,
      default: "",
    },
    icon: {
      type: String,
      default: "",
    },
  });
  const menuStore = useMenuStore();
  //   const settingStore = useSettingStore();
  const route = useRoute();
  const router = useRouter();

  const currentMenuItem = computed(() => {
    const userPanelMenu = menuStore.menus["پنل کاربری"]?.children || [];

    return userPanelMenu.find((item) => item.url === route.path);
  });

  const backBtn = () => {
    if (route.path !== "/dashboard") router.go(-1);
    else emit("goBack");
  };
</script>
