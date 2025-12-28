<template>
  <div
    class="gi-sidebar-wrap mb-[30px] rounded-[5px] border-[1px] border-solid border-[#eee] p-[15px]"
  >
    <!-- Sidebar Summary Block -->
    <div class="gi-sidebar-block">
      <base-collapse-card
        v-model:show="isShowSummery"
        color="black"
        class="mb-5 bg-white"
      >
        <template #title>
          <div class="gi-sb-title">
            <h3
              class="gi-sidebar-title relative mb-[0] text-[20px] font-semibold leading-[1.2] tracking-[0] text-[#4b5966] max-[1199px]:text-[18px]"
            >
              خلاصه
            </h3>
          </div>
        </template>
        <div class="gi-sb-block-content mt-[15px]">
          <div class="gi-checkout-summary">
            <div class="mb-[10px] flex items-center justify-between">
              <span
                class="text-left text-[14px] leading-[24px] tracking-[0] text-[#777]"
              >
                قیمت کالاها
              </span>
              <span
                class="text-right text-[15px] font-medium leading-[24px] text-[#4b5966]"
              >
                {{ formatNumber(cartStore?.total_price) }}
                تومان
              </span>
            </div>
            <div class="mb-[10px] flex items-center justify-between">
              <span
                class="text-left text-[14px] leading-[24px] tracking-[0] text-[#777]"
              >
                هزینه ارسال
              </span>
              <span
                class="text-right text-[15px] font-medium leading-[24px] text-[#4b5966]"
              >
                {{ formatNumber(cartStore?.send_price) }}
                تومان
              </span>
            </div>
            <div class="mb-[10px] flex items-center justify-between">
              <span
                class="text-left text-[14px] leading-[24px] tracking-[0] text-[#777]"
              >
                تخفیف
              </span>
              <span
                class="text-right text-[15px] font-medium leading-[24px] text-[#4b5966]"
              >
                <base-btn
                  variant="text"
                  class="gi-checkout-coupan p-0 text-[14px] font-medium text-[#5caf90]"
                  :loading="loadingCoupon"
                  @click="applyCoupon"
                >
                  {{ showCouponModal ? "اعمال" : "اعمال تخفیف" }}
                </base-btn>
              </span>
            </div>
            <div
              :style="
                showCouponModal === false ? 'display: none;' : 'display: block'
              "
              class="gi-checkout-coupan-content mb-[10px] flex items-center justify-between"
            >
              <form-coupon-input
                :modelValue="couponCode"
                height="48px"
                placeholder="کد تخفیف خود را وارد کنید"
                class="mb-[10px] flex w-full items-baseline justify-between"
                :disabled="loading"
                @setCoupon="applyCoupon"
                @update:modelValue="(val) => (couponCode = val)"
              />
            </div>
            <div
              class="gi-checkout-summary-total mb-[0] mt-[16px] flex items-center justify-between border-t-[1px] border-solid border-[#eee] pt-[19px]"
            >
              <span
                class="font-manrope text-left text-[16px] font-semibold tracking-[0] text-[#4b5966]"
              >
                مجموع پرداختی
              </span>
              <span
                class="font-manrope text-right text-[16px] font-semibold text-[#4b5966]"
              >
                {{ formatNumber(cartStore?.payable_price) }}
                تومان
              </span>
            </div>
          </div>
          <div class="gi-checkout-pro">
            <div class="mb-0 w-full">
              <div
                v-for="(item, index) in cartStore.variations"
                :key="index"
                class="gi-product-inner flex cursor-pointer flex-col overflow-hidden rounded-[5px] border-[1px] border-solid border-[#eee] transition-all duration-[0.3s] ease-in-out"
              >
                <div
                  class="gi-pro-image-outer ease relative z-[11] transition-all delay-[0s] duration-[0.3s]"
                >
                  <div class="gi-pro-image overflow-hidden">
                    <a
                      class="image pointer-events-none relative block overflow-hidden"
                    >
                      <img
                        :src="item?.product?.image"
                        class="main-image ease max-w-full transition-all delay-[0s] duration-[0.3s]"
                        alt="product"
                      />
                      <img
                        :src="item?.product?.image"
                        class="hover-image ease absolute left-[0] top-[0] z-[1] opacity-[0] transition-all delay-[0s] duration-[0.3s]"
                        alt="product"
                      />
                    </a>
                  </div>
                </div>
                <div
                  class="gi-pro-content relative z-[10] flex h-full flex-col border-t-[1px] border-solid border-[#eee] p-[20px] text-right"
                >
                  <div class="gi-pro-title mb-[10px] h-full text-[16px]">
                    <nuxt-link
                      class="!line-clamp-3 block text-[14px] font-normal text-[#4b5966] hover:text-[#5caf90]"
                      :to="`/products/${item.product?.code}/${item.product?.slug}`"
                    >
                      {{ item?.product?.name }}
                    </nuxt-link>
                  </div>
                  <span class="gi-price">
                    <span
                      class="old-price text-[14px] text-[#777] line-through"
                    >
                      {{ formatNumber(item?.variant?.price) }}
                      تومان
                    </span>
                    <span
                      class="new-price mr-[7px] text-[14px] font-bold text-[#4b5966]"
                    >
                      {{ formatNumber(item?.variant?.sale_price) }}
                      تومان
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </base-collapse-card>
    </div>
    <!-- Sidebar Summary Block -->
  </div>
  <div
    class="gi-sidebar-wrap gi-checkout-del-wrap mb-[30px] rounded-[5px] border-[1px] border-solid border-[#eee] p-[15px]"
  >
    <!-- Sidebar Summary Block -->
    <cart-checkout-sidebar-delivery :sends="sends" :loadingSend="loadingSend" />
    <!-- Sidebar Summary Block -->
  </div>
  <div
    class="gi-sidebar-wrap gi-checkout-pay-wrap mb-[30px] rounded-[5px] border-[1px] border-solid border-[#eee] p-[15px]"
  >
    <!-- Sidebar Payment Block -->
    <cart-checkout-sidebar-payment />
    <!-- Sidebar Payment Block -->
  </div>
</template>

<script setup>
  import { useSendApi } from "@/composables/models/send/api";
  import { useCouponApi } from "@/composables/models/coupon/api";
  import { useCartStore } from "@/stores/cart";

  ///// imports /////

  ///// page meta /////
  const props = defineProps({
    cartStore: {
      type: Object,
      default: () => ({}),
    },
  });

  const { sends, getSends, loadingSend } = useSendApi();
  const { loadingCoupon } = useCouponApi();
  const isShowSummery = ref(true);
  const storeCart = useCartStore();
  const couponCode = ref("");

  const showCouponModal = ref(false);
  const loading = ref(false);

  const applyCoupon = async () => {
    console.log("couponCode.value", couponCode.value, props.cartStore.id);
    if (!showCouponModal.value) {
      showCouponModal.value = true;

      return;
    }

    storeCart.setCoupon({
      cart_id: props.cartStore.id,
      coupon_code: couponCode.value,
    });
  };
  ///// v-models /////

  ///// props/emits /////

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
  getSends();
</script>
