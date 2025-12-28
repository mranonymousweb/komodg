<template>
  <div class="mx-auto flex justify-center px-4 pt-5 lg:px-16">
    <div class="w-full max-w-4xl">
      <!-- Stepper -->
      <div class="flex justify-center pb-10">
        <elements-stepper-item-2
          :stepTitles="stepTitles"
          :stepIcons="stepIcons"
          :currentStep="currentStep"
        />
      </div>

      <!-- Payment Options -->
      <div class="background space-y-6">
        <template v-if="!loadingPayment">
          <div
            v-for="(item, i) in payments"
            :key="i"
            class="flex flex-col rounded-12 border border-light-gray-2 bg-dark-gray-2 p-4"
          >
            <form-radio
              :value="item?.id"
              :label="item?.title"
              color="light-green"
              name="paymentType"
              @click="selectItem(item?.id)"
            />
          </div>
        </template>
        <template v-else>
          <base-skeleton
            v-for="i in 5"
            :key="i"
            width="100%"
            height="100px"
            class="mb-5 rounded-12"
          />
        </template>
      </div>

      <!-- Action Button -->
      <div
        class="flex flex-col-reverse items-center justify-center sm:flex-row sm:justify-between"
      >
        <div class="flex justify-center pb-16 pt-4 sm:justify-start sm:py-12">
          <base-btn
            dark
            class="h-[48px] w-[180px] rounded-12 text-white"
            large
            variant="outlined"
            :block="$display.smAndDown ? true : false"
            elevation="0"
            :loading="cartStore.loading || loadingCart"
            @click="$router.go(-1)"
          >
            <span class="text-16 font-extrabold"> بازگشت </span>
          </base-btn>
        </div>
        <div class="flex justify-center pt-4 sm:justify-end sm:py-12">
          <base-btn
            large
            :loading="loadingPayment || loadingCart"
            class="hover:bg-primary-dark h-[48px] w-[180px] rounded-12 bg-primary text-16 font-extrabold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-50"
            @click="onPay"
          >
            <span>تایید و ادامه</span>
          </base-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  import { usePaymentApi } from "@/composables/models/payment/api";
  import { useCartApi } from "@/composables/models/cart/api";
  import { useCartStore } from "@/stores/cart";

  // Constants
  const stepTitles = [
    "انتخاب محصولات",
    "انتخاب آدرس و زمان",
    "پرداخت صورتحساب",
    "پایان خرید",
  ];

  const stepIcons = [
    {
      image1: "svg/bag_case.svg",
      image2: "/svg/bag_case.svg",
    },
    {
      image1: "/svg/green_location_map.svg",
      image2: "svg/location.svg",
    },
    {
      image1: "/svg/green_bill_document.svg",
      image2: "/svg/bill_document.svg",
    },
    {
      image1: "/svg/green_checkmark.svg",
      image2: "/svg/checkmark.svg",
    },
  ];

  const cartStore = useCartStore();

  // Methods
  const { getPaymentsType, payments, loadingPayment } = usePaymentApi();

  const { updateCart, createPayCart, loadingCart } = useCartApi();

  const selectedPaymentType = ref("");
  const currentStep = ref(3);

  const selectItem = (selectedId) => {
    selectedPaymentType.value = selectedId;
  };

  const pay = async () => {
    const cardId = cartStore.id;
    console.log("cartID", cartStore.id);

    const response = await createPayCart(cardId);

    if (response?.failed) return;

    showMessage(1003, "info");
    window.location.href = response.data.action;
  };

  const onPay = async () => {
    if (!selectedPaymentType.value) {
      toast.warning("لطفا نحوه پرداخت را انتخاب نمایید");

      return;
    }

    if (cartStore.pay_type?.id !== selectedPaymentType.value) {
      const data = postPrepare();
      data.append("pay_type_id", selectedPaymentType.value);
      // data.append("create_by", userStore.id);
      const response = await updateCart(data, cartStore.id, "update", false);

      if (response.failed) return;
      console.log("cart", response.data);

      // cartStore.setData(response.data);
      await pay();
    } else {
      await pay();
    }
  };

  // Lifecycle
  getPaymentsType();
</script>
