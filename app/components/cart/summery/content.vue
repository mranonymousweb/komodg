<template>
  <div>
    <div
      class="gi-sidebar-wrap mb-[0] rounded-[5px] border-[1px] border-solid border-[#eee] p-[15px]"
    >
      <!-- Sidebar Summary Block -->
      <div class="gi-sidebar-block">
        <div>
          <div class="gi-sb-title">
            <h3
              class="gi-sidebar-title relative mb-[0] text-[20px] font-semibold leading-[1.2] tracking-[0] text-[#4b5966] max-[1199px]:text-[18px]"
            >
              خلاصه
            </h3>
          </div>
          <div>
            <!-- <base-collapse-card
              v-model="vModel"
              color="black"
              :withDivider="true"
              showIcon
              class="mb-5 bg-white"
            >
              <template #title>
                <div class="gi-sb-block-content mb-[0] border-b-[0] mt-[15px]">
                  <h4
                    class="mb-[0] text-[17px] font-bold tracking-[0] leading-[1.2] border-[#eee] text-[#777] pb-[15px] relative flex items-center justify-between"
                  >
                    تخمین هزینه ارسال
                  </h4>
                </div>
              </template>
              <form-container ref="formRef" class="w-full">
                <div class="gi-cart-form pt-[19px]">
                  <p
                    class="text-[#777] text-[14px] mb-[10px] tracking-[0] leading-[28px] font-light"
                  >
                    مقصد خود را وارد کنید تا تخمین هزینه ارسال محاسبه شود.
                  </p>
                </div>
                <form-base
                  :model="model"
                  :schema="schema"
                  :row="{ noGutters: false }"
                />
              </form-container>
            </base-collapse-card> -->
          </div>
          <div class="gi-sb-block-content mb-[0] mt-[15px] border-b-[0]">
            <div class="gi-cart-summary-bottom">
              <div class="gi-cart-summary">
                <div class="mb-[10px] flex items-center justify-between">
                  <span
                    class="text-left text-[14px] leading-[24px] tracking-[0] text-[#4b5966]"
                  >
                    قیمت کالاها
                  </span>
                  <span
                    class="text-right text-[14px] font-medium leading-[24px] text-[#4b5966]"
                  >
                    {{ formatNumber(cart?.total_price) }}
                    تومان
                  </span>
                </div>
                <div class="mb-[10px] flex items-center justify-between">
                  <span
                    class="text-left text-[14px] leading-[24px] tracking-[0] text-[#4b5966]"
                  >
                    هزینه ارسال
                  </span>
                  <span
                    class="text-right text-[14px] font-medium leading-[24px] text-[#4b5966]"
                  >
                    {{ formatNumber(cart?.send_price) }}
                    تومان
                  </span>
                </div>
                <div class="mb-[10px] flex items-center justify-between">
                  <span
                    class="text-left text-[14px] leading-[24px] tracking-[0] text-[#4b5966]"
                  >
                    تخفیف کوپن
                  </span>
                  <span
                    class="text-right text-[14px] font-medium leading-[24px] text-[#5caf90]"
                  >
                    <base-btn
                      variant="text"
                      class="gi-checkout-coupan p-0 text-[14px] font-medium text-[#5caf90]"
                      @click="applyCoupon"
                    >
                      اعمال تخفیف
                    </base-btn>
                  </span>
                </div>
                <div
                  :style="
                    showCouponModal === false
                      ? 'display: none;'
                      : 'display: block'
                  "
                  class="gi-cart-coupan-content mb-[0] hidden"
                >
                  <form-coupon-input
                    v-model="couponCode"
                    height="48px"
                    placeholder="کد تخفیف خود را وارد کنید"
                    class="mb-[10px] flex w-full items-baseline justify-between"
                  />
                </div>
                <div
                  class="gi-cart-summary-total mb-[0] mt-[16px] flex items-center justify-between border-t-[1px] border-solid border-[#eee] pt-[19px]"
                >
                  <span
                    class="text-left text-[16px] font-medium leading-[24px] tracking-[0] text-[#4b5966]"
                    >مقدار کل
                  </span>
                  <span
                    class="text-right text-[16px] font-medium leading-[24px] tracking-[0] text-[#4b5966]"
                  >
                    {{ formatNumber(cart?.payable_price) }}
                    تومان
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  // import { useGlobalSchema } from "@/composables/models/globalSchema";
  // import { useCountyStore } from "@/stores/county";

  defineProps({
    cart: {
      type: Object,
      required: true,
    },
  });
  // const countyStore = useCountyStore();

  const couponCode = ref("");

  // const { model, schema } = useGlobalSchema({
  //   county_id: {
  //     type: "form-auto-complete",
  //     label: "شهر",
  //     itemText: "name",
  //     itemValue: "id",
  //     class: "text-dark-gry",
  //     noFetch: true,
  //     backgroundColor: "white",
  //     variant: "outlined",
  //     height: "2.75rem",
  //     items: [],
  //     loading: false,
  //     col: { cols: 12 },
  //   },
  //   postal_code: {
  //     type: "form-text-field",
  //     label: "کد پستی",
  //     backgroundColor: "white",
  //     variant: "outlined",
  //     height: "2.75rem",
  //     rules: [rules.numeric, rules.max(10, "کدپستی مجاز نیست")],
  //     col: { cols: 12 },
  //   },
  // });

  const showCouponModal = ref(false);

  const applyCoupon = () => {
    showCouponModal.value = !showCouponModal.value;
  };

  // const initializeCounties = async () => {
  //   schema.county_id.loading = true;
  //   const response = await countyStore.getCounties();
  //   schema.county_id.items = response?.data;
  //   schema.county_id.loading = false;
  // };

  // initializeCounties();
</script>
