<template>
  <div>
    <div
      v-if="showMenu"
      :class="showMenu ? '' : 'hidden'"
      class="gi-mobile-menu-overlay fixed left-[0] top-[0] z-[16] h-screen w-full bg-[#000000cc]"
      @click="closeCartDialog"
    />
    <div
      id="gi-mobile-menu"
      :class="showMenu ? 'gi-menu-open' : ''"
      class="gi-mobile-menu fixed left-[0] right-[auto] top-[0] z-[17] flex h-full w-[340px] flex-col overflow-auto bg-[#fff] px-[20px] pb-[20px] pt-[15px] transition-all duration-[0.3s] ease-in-out max-[480px]:w-[300px]"
    >
      <div
        class="gi-menu-title flex w-full flex-wrap justify-between pb-[10px]"
      >
        <span
          class="menu_title flex items-center text-[16px] font-semibold text-[#4b5966]"
        >
          منو من
        </span>
        <button
          type="button"
          class="relative mx-[5px] border-0 bg-transparent text-[30px] leading-[1] text-[#777]"
          :class="showMenu ? '' : 'gi-close-menu'"
          @click="closeCartDialog"
        >
          <nuxt-icon name="mdi:close" size="24" />
        </button>
      </div>
      <div class="mb-3 mt-1 flex items-center gap-[6px]">
        <!-- Header User Start -->
        <base-btn
          class="!h-10 !min-h-0 !py-2 !text-white"
          to="/products/create"
        >
          <nuxt-icon name="mdi:plus" />
          ایجاد آگهی
        </base-btn>
        <div class="flex-1" />
        <nuxt-link
          class="gi-header-btn gi-header-user dropdown-toggle gi-user-toggle relative flex w-[auto] items-center whitespace-nowrap text-[#4b5966] transition-all duration-[0.3s] ease-in-out"
          title="حساب کاربری"
          :to="userStore.isLoggedIn ? '/panel/dashboard' : '/login'"
        >
          <div class="header-icon relative flex !text-primary">
            <nuxt-icon
              :name="userStore.isLoggedIn ? 'mdi:account' : 'mdi:login'"
              size="24"
            />
          </div>
        </nuxt-link>
        <common-header-notifications v-if="userStore?.isLoggedIn" />

        <nuxt-link
          v-if="userStore?.isLoggedIn"
          class="relative flex items-center"
          title="چت"
          to="/chat"
        >
          <nuxt-icon
            name="mdi:telegram"
            class="relative cursor-pointer text-primary"
            size="25px"
          />
          <base-chip
            v-if="userStore.messagesCount"
            color="var(--secondary)"
            variant="flat"
            class="absolute right-[-12px] top-[-2px] h-5 w-5"
            size="x-small"
          >
            <span class="tertiary-text z-2 mt-1 text-12">
              {{ userStore.messagesCount }}
            </span>
          </base-chip>
        </nuxt-link>
      </div>
      <div class="gi-menu-inner">
        <div class="gi-menu-content">
          <ul>
            <li class="drop-list dropdown relative w-full">
              <common-header-counties-dialog
                v-model="showCountyDialog"
                class="ropdown-arrow mb-[12px] block flex w-full cursor-pointer items-center justify-between border-[1px] border-solid border-[#eee] p-[12px] text-[15px] font-medium capitalize text-[#777]"
                @click="showCountyDialog = true"
              />
            </li>
            <li
              v-for="(item, index) in headerMobile"
              :key="index"
              class="drop-list dropdown relative w-full"
            >
              <base-collapse-card
                v-if="item.children.length"
                class="w-full"
                @showHeader="selectCategory(item)"
              >
                <template #title>
                  <div
                    class="dropdown-arrow mb-[12px] block flex w-full items-center justify-between border-[1px] border-solid border-[#eee] p-[12px] text-[15px] font-medium capitalize text-[#777]"
                  >
                    {{ item.title }}
                    <nuxt-icon name="mdi:plus" />
                  </div>
                </template>
                <base-collapse-card
                  v-for="(category, _index) in item?.children || []"
                  :key="_index"
                  :showIcon="true"
                >
                  <template #title>
                    <div
                      class="dropdown-arrow block flex w-full items-center justify-between p-[12px] text-[15px] font-medium capitalize text-[#777]"
                    >
                      <nuxt-link
                        :to="category?.url || '#'"
                        @click="showMenu = false"
                      >
                        {{ category.title }}
                      </nuxt-link>
                    </div>
                  </template>
                  <ul class="cat-list">
                    <li>
                      <nuxt-link
                        v-for="(link, i) in category?.children"
                        :key="i"
                        :to="link?.url || '#'"
                        class="mb-[0] block py-[12px] pl-[0] pr-[15px] text-[14px] font-normal capitalize text-[#777]"
                        @click="showMenu = false"
                      >
                        {{ link.title }}
                      </nuxt-link>
                    </li>
                  </ul>
                </base-collapse-card>
              </base-collapse-card>
              <nuxt-link v-else :to="item.url">
                <div
                  class="dropdown-arrow mb-[12px] block flex w-full items-center justify-between border-[1px] border-solid border-[#eee] p-[12px] text-[15px] font-medium capitalize text-[#777]"
                >
                  {{ item.title }}
                  <nuxt-icon name="mdi:chevron-left" />
                </div>
              </nuxt-link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const showMenu = defineModel("showMenu", {
    type: Boolean,
    default: false,
  });

  const emit = defineEmits(["closeDialog"]);

  const props = defineProps({
    headerMenuItems: {
      default: () => ({}),
      type: Object,
    },
    allCategoryMenuItems: {
      default: () => ({}),
      type: Object,
    },
  });

  const selectedCategory = ref(null);
  const showCountyDialog = ref(false);
  const userStore = useUserStore();

  const closeCartDialog = () => {
    emit("closeDialog");
  };

  const selectCategory = (item) => {
    selectedCategory.value = item;
  };

  const headerMobile = computed(() => {
    return props.headerMenuItems?.concat(props.allCategoryMenuItems);
  });
</script>
