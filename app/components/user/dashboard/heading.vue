<template>
  <div v-if="$display.mdAndUp">
    <div class="heading flex items-center justify-between rounded-t-12">
      <div class="flex items-center">
        <base-btn
          v-if="hasBackBtn"
          variant="text"
          class="m-0 w-5 p-0 text-white"
          icon="mdi:arrow-left"
          @click="backBtn"
        />
        <div>
          <base-img
            v-if="hasIcon && (currentMenuItem?.icon || icon)"
            width="20px"
            height="20px"
            class="white-image m-0 p-0"
            :src="currentMenuItem?.icon || icon || ''"
          />
        </div>

        <div class="text-12 font-normal sm:text-16 md:mr-1 md:mr-2">
          {{ currentMenuItem?.title || title || "" }}
        </div>
      </div>

      <slot>
        <nuxt-link v-if="toHome" to="/">
          <div class="flex items-center gap-2">
            <span>
              <base-img :src="img" width="18px" />
            </span>
            <span>
              {{ backText }}
            </span>
          </div>
        </nuxt-link>
      </slot>
    </div>
  </div>
  <div v-else class="header">
    <div class="w-100 relative flex items-center justify-between py-7">
      <nuxt-link to="/">
        <base-img
          class="mr-2"
          width="34px"
          height="34px"
          :src="settingStore.settings?.setting_profile_header_logo"
        />
      </nuxt-link>

      <p
        class="absolute right-1/2 mr-1 translate-x-1/2 text-14 font-bold text-primary md:mr-0"
      >
        {{ currentMenuItem?.title || title || "" }}
      </p>
      <slot />

      <base-btn
        v-if="hasBackBtnMobile"
        variant="text"
        icon="mdi:arrow-left"
        class="h-8 w-8 p-0 text-primary md:pl-4"
        @click="backBtn"
      />
    </div>
    <!-- <div class="flex items-center mt-3 justify-center text-white rounded-12">
    </div> -->
  </div>
</template>

<script setup>
  import { useMenuStore } from "@/stores/menu";
  import { useSettingStore } from "@/stores/setting";

  const emit = defineEmits(["goBack"]);

  defineProps({
    hasBackBtn: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "",
    },
    icon: {
      type: String,
      default: "",
    },
    hasIcon: {
      type: Boolean,
      default: true,
    },
    backText: {
      type: String,
      default: "بازگشت به صفحه اصلی",
    },
    img: {
      type: String,
      default: "img/dashboard/home.svg",
    },
    toHome: {
      type: Boolean,
      default: true,
    },
    hasBackBtnMobile: {
      type: Boolean,
      default: false,
    },
  });
  const menuStore = useMenuStore();
  const settingStore = useSettingStore();
  const route = useRoute();
  const router = useRouter();

  const currentMenuItem = computed(() => {
    const userPanelMenu = menuStore.menus["پنل کاربری"]?.children || [];

    return userPanelMenu.find((item) => item.url === route.path);
  });

  const backBtn = () => {
    if (route.path !== "/panel/dashboard") router.go(-1);
    else emit("goBack");
  };
</script>

<style scoped lang="scss">
  .heading {
    // height: 49px;
    width: 100%;
  }
  .white-image {
    filter: invert(1) brightness(2) !important;
  }
  .primary-image {
    filter: invert(0.2) sepia(1) saturate(2) hue-rotate(-180deg) brightness(0.8)
      contrast(1);
  }
  .header {
    background-repeat: no-repeat;
    background-size: 100% 80%;
    background-position: center start;
    position: relative;
    width: 100%;

    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  @media (max-width: 960px) {
    .header {
      background-size: 100% 80%;
    }
  }

  @media (max-width: 768px) {
    .header {
      background-size: 100% 80%;
    }
  }
</style>
