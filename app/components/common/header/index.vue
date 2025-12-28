<template>
  <header
    class="gi-header relative z-100 border-b border-solid border-[#eee] bg-white"
  >
    <div
      class="gi-header-bottom mx-auto !max-w-[1600px] px-2 py-[12px] max-[991px]:border-b-[1px] max-[991px]:py-[10px] md:px-[66px]"
    >
      <div class="relative mx-auto flex flex-wrap items-center justify-between">
        <div class="flex w-full flex-wrap">
          <div
            class="gi-flex flex w-full flex-row items-center justify-between"
          >
            <!-- Header Logo Start -->
            <div class="flex items-center gap-2">
              <div class="gi-header-logo self-center">
                <div class="header-logo text-left">
                  <nuxt-link to="/">
                    <img
                      src="/svg/logo.webp"
                      alt="Site Logo"
                      class="hidden h-[50px] md:block lg:h-[60px]"
                    />
                    <img
                      src="/svg/logo-mobile.webp"
                      alt="Site Logo"
                      class="h-[50px] md:hidden lg:h-[60px]"
                    />
                  </nuxt-link>
                </div>
              </div>
              <!-- Header Logo End -->
              <!-- Main Menu Start -->
              <div
                v-if="$display.lgAndUp"
                id="gi-main-menu-desk"
                class="flex w-fit items-center"
              >
                <div class="nav-desk">
                  <div
                    class="flex w-full flex-wrap px-[12px] min-[1400px]:relative"
                  >
                    <div
                      class="flex w-full basis-auto items-center gap-2 self-center"
                    >
                      <!-- <common-header-navbar
                      :menuItems="menuStore?.menus?.['هدر']?.children"
                    /> -->
                      <common-header-counties-dialog />
                      <common-header-categories
                        :menuItems="
                          menuStore?.menus?.['همه دسته بندی‌ ها']?.children
                        "
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div v-else>
                <common-header-mobile
                  v-model:showMenu="showMenu"
                  :headerMenuItems="menuStore?.menus?.['هدر']?.children"
                  :allCategoryMenuItems="
                    menuStore?.menus?.['همه دسته بندی‌ ها']?.children
                  "
                  @closeDialog="closeMenuDialog"
                />
              </div>
            </div>

            <!-- Main Menu End -->
            <!-- Header Button Start -->
            <common-search
              v-if="$display.mdAndUp"
              class="md:max-w-[340px] xl:max-w-[450px]"
            />
            <div class="gi-header-action self-center max-[991px]:hidden">
              <div
                class="gi-header-bottons flex items-center justify-end gap-[6px]"
              >
                <!-- Header User Start -->
                <base-btn
                  class="!h-10 !min-h-0 !py-2 !text-white"
                  to="/products/create"
                >
                  <nuxt-icon name="mdi:plus" />
                  ایجاد آگهی
                </base-btn>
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
                <!-- Header wishlist End -->
                <!-- Header Cart Start -->
                <div
                  v-if="hasCartBtn"
                  variant="text"
                  color="black"
                  class="gi-header-btn gi-cart-toggle relative flex w-[auto] cursor-pointer items-center whitespace-nowrap text-[#4b5966] transition-all duration-[0.3s] ease-in-out"
                  title="نهایی کردن خرید"
                  @click="toggleCart"
                >
                  <div class="header-icon relative mr-4 flex">
                    <nuxt-icon name="mdi:shopping" size="24" />

                    <span
                      v-if="cartStore.variations?.length"
                      class="gi-header-count gi-cart-count absolute right-[-6px] top-[-2px] flex h-[15px] w-[15px] items-center justify-center rounded-[50%] text-[11px] text-[#fff] opacity-[0.8]"
                    >
                      {{ cartStore.variations?.length }}
                    </span>
                  </div>
                  <div
                    class="gi-btn-desc flex flex-col uppercase max-[1199px]:hidden"
                  >
                    <span
                      class="gi-btn-title mb-[6px] text-[12px] font-medium capitalize leading-[1] tracking-[0.6px] text-[#777] transition-all duration-[0.3s] ease-in-out"
                    >
                      سبد خرید
                    </span>
                    <span
                      class="gi-btn-stitle text-[13px] font-medium leading-[14px] text-[#4b5966] transition-all duration-[0.3s] ease-in-out max-[1199px]:min-w-[48px] max-[1199px]:text-[11px]"
                    >
                      <b class="gi-cart-count">
                        {{ cartStore.variations?.length || 0 }}
                      </b>
                      -مورد
                    </span>
                  </div>
                </div>
                <!-- Header Cart End -->
              </div>
            </div>
            <!-- Header Top responsive Action -->
            <div
              class="shrink-[0] grow-[1] basis-[0%] items-center justify-end min-[576px]:flex min-[992px]:hidden"
            >
              <div class="gi-header-bottons flex justify-end">
                <div class="flex flex-row items-center">
                  <div
                    v-if="$display.mdAndDown"
                    class="gi-header-search my-[0] self-center max-[991px]:m-0"
                  >
                    <div class="mx-[-15xpx] flex-1">
                      <common-search class="max-w-[270px] md:max-w-none" />
                    </div>
                  </div>
                  <a
                    v-if="hasCartBtn"
                    href="javascript:void(0)"
                    class="gi-header-btn gi-cart-toggle relative flex w-[auto] items-center text-[#4b5966] transition-all duration-[0.3s] ease-in-out"
                  >
                    <div class="header-icon relative flex" @click="toggleCart">
                      <nuxt-icon name="mdi:shopping" size="24" />
                      <span class="main-label-note-new" />
                    </div>
                    <span
                      v-if="cartStore.variations?.length"
                      class="gi-header-count gi-cart-count absolute right-[-6px] top-[-2px] flex h-[15px] w-[15px] items-center justify-center rounded-[50%] text-[11px] text-[#fff] opacity-[0.8]"
                    >
                      {{ cartStore.variations?.length }}
                    </span>
                  </a>
                  <!-- Header Cart End -->
                  <!-- Header menu Start -->
                  <div @click="openMenu">
                    <nuxt-icon name="mdi:menu" size="24" />
                  </div>
                  <!-- Header menu End -->
                </div>
              </div>
            </div>
            <!-- Header Top responsive Action -->
          </div>
        </div>
      </div>
    </div>
    <!-- Header Button End -->
    <!-- Cart sidebar Start -->
    <common-header-cart
      v-if="hasCartBtn"
      :cartStore="cartStore"
      :showCart="showCart"
      @closeDialog="closeCartDialog"
      @removeItem="remove"
      @routeToCartPage="goToCartPage"
    />
    <!-- Cart sidebar end -->
  </header>
</template>

<script setup>
  // const settingStore = useSettingStore();
  // const userStore = useUserStore();
  // const show = ref(false);
  import { useCartApi } from "@/composables/models/cart/api";
  import { useCartStore } from "@/stores/cart";
  import { useMenuStore } from "@/stores/menu";
  import { useUserStore } from "@/stores/user";

  defineProps({
    hasCartBtn: {
      type: Boolean,
      default: false,
    },
  });

  const menuStore = useMenuStore();
  const userStore = useUserStore();

  const router = useRouter();
  const cartStore = useCartStore();
  const showMenu = ref(false);
  const { getCart } = useCartApi();
  const showCart = ref(false);

  const openMenu = () => {
    showMenu.value = !showMenu.value;
  };

  const toggleCart = () => {
    showCart.value = !showCart.value;
  };

  const closeMenuDialog = () => {
    showMenu.value = false;
  };

  const closeCartDialog = () => {
    showCart.value = false;
  };

  const goToCartPage = () => {
    router.push({ name: "cart" });
    closeCartDialog();
  };

  const remove = async (variant) => {
    try {
      await cartStore.addOrSet({
        variant: variant,
        count: "0",
      });
      toast.success("با موفقیت حذف شد");
    } catch (error) {
      showError(error);
    } finally {
      getCart();
    }
  };
</script>

<style scoped lang="scss">
  .base-aspect__content {
    display: flex;
    justify-content: end;
    align-items: end;
  }
</style>
