<template>
  <div class="gi-sidebar-block">
    <base-collapse-card
      v-model:show="isShow"
      color="black"
      class="mb-5 bg-white"
    >
      <template #title>
        <div class="gi-sb-title">
          <h3
            class="gi-sidebar-title relative mb-[0] text-[20px] font-semibold leading-[1.2] tracking-[0] text-[#4b5966] max-[1199px]:text-[18px]"
          >
            روش های پرداخت
          </h3>
        </div>
      </template>
      <div class="gi-sb-block-content mt-[15px]">
        <div class="gi-checkout-del">
          <div
            class="gi-del-desc mb-[15px] block text-[14px] font-light leading-[0] leading-[24px] text-[#777]"
          >
            لطفاً روش پرداخت مورد نظر را برای این سفارش انتخاب کنید.
          </div>
          <!-- <form action="#"> -->
          <div class="space-y-6">
            <template v-if="!loadingPayment">
              <div v-for="(item, i) in payments" :key="i">
                <form-radio
                  :value="item?.id"
                  :modelValue="cartStore.pay_type?.id"
                  :label="item?.title"
                  color="light-green"
                  name="paymentType"
                  @click="selectItem(item)"
                />
              </div>
            </template>
            <template v-else>
              <base-skeleton
                v-for="i in 3"
                :key="i"
                width="100%"
                height="30px"
                class="mb-5 rounded-12"
              />
            </template>
          </div>

          <!-- </form> -->
        </div>
      </div>
    </base-collapse-card>
  </div>
</template>

<script setup>
  import { usePaymentApi } from "@/composables/models/payment/api";
  import { useCartStore } from "@/stores/cart";

  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////

  ///// refs /////
  const { getPaymentsType, payments, loadingPayment } = usePaymentApi();
  const isShow = ref(true);
  const cartStore = useCartStore();

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const selectItem = (item) => {
    // cartStore.paymentTypeId = id;
    cartStore.pay_type = item;
  };

  ///// watchers /////

  watch(
    () => payments.value,
    () => {
      if (!payments.value.length || cartStore.pay_type) return;

      selectItem(payments.value[0]);
    },
  );

  ///// lifecycle /////
  getPaymentsType();
</script>
