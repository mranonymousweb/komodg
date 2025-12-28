<template>
  <div class="background-section flex-center flex min-h-[70dvh]">
    <div
      v-if="loadingPayment"
      class="mx-auto flex flex-col items-center justify-center"
    >
      <base-skeleton width="20%" height="100px" class="my-6 md:my-10" />
      <base-skeleton width="90%" height="300px" />
    </div>

    <base-row
      v-else
      no-gutters
      class="w-full flex-col items-center justify-center px-16"
    >
      <base-col cols="12" class="flex items-center justify-center">
        <div class="flex flex-col items-center justify-center">
          <div class="flex h-full items-center justify-center rounded-12">
            <base-img
              v-if="isVerified"
              src="/svg/icons8-checkmark (1) 1(1).svg"
              contain
              width="150px"
              height="150px"
              size="large"
              class="mt-24"
            />
            <base-img
              v-else
              src="/svg/cross-mark_10015040.png"
              contain
              width="74px"
              height="74px"
              size="large"
            />
          </div>
          <p
            class="my-6 text-14 font-extrabold sm:text-24"
            :class="isVerified ? 'text-primary' : 'text-tomato-red/70'"
          >
            {{ paymentText }}
          </p>
          <div
            v-if="payment.formatted_type === 'سفارش'"
            class="mb-6 text-center text-12 text-dark-gray md:text-25"
          >
            سفارش شما در حال بررسی است. اطلاعات ورود به سیستم، به شما پیامک
            می‌شود.
          </div>
        </div>
      </base-col>

      <base-col cols="6" class="mb-8 flex flex-col items-center justify-center">
        <base-btn
          block
          variant="text"
          :loading="loadingPayment"
          :class="isVerified ? 'bg-primary' : 'bg-tomato-red'"
          class="w-[320px] rounded-12 text-16 font-semibold text-white hover:!bg-tomato-red/80"
          to="/"
        >
          {{ isVerified ? "بازگشت به صفحه اصلی" : "دوباره تلاش کنید" }}
        </base-btn>
        <base-btn
          v-if="isVerified"
          block
          variant="outlined"
          :loading="loadingPayment"
          class="mt-2 w-[320px] rounded-12 text-16 font-semibold"
          to="/panel/order"
        >
          بازگشت به صفحه سفارشات
        </base-btn>
      </base-col>

      <!-- <div
        v-if="isVerified && payment.formatted_type !== 'سفارش'"
        class="w-full max-w-[70%]"
      >
        <elements-table-item-1
          v-if="payment.model?.variations?.length"
          :items="payment.model?.variations"
          :deliveryPrice="payment.model?.delivery_price"
          :payablePrice="payment.price"
        />
        <elements-box-item-45
          :address="payment?.model?.address?.address"
          :name="payment?.model?.address?.first_name"
          :lastName="payment?.model?.address?.last_name"
        />
      </div> -->
    </base-row>
  </div>
</template>

<script setup>
  import { usePaymentApi } from "@/composables/models/payment/api";
  import { useCartStore } from "@/stores/cart";

  const route = useRoute();

  const cartStore = useCartStore();

  const { getPayment, payment, loadingPayment } = usePaymentApi();

  const isVerified = computed(
    () => payment.value?.status === getStatusById(16),
  );

  // const isCharge = computed(
  //   () =>
  //     payment.value?.formatted_type === "شارژ حساب" ||
  //     payment.value?.formatted_type === "سفارش",
  // );

  const paymentText = computed(() =>
    isVerified.value
      ? "پرداخت شما با موفقیت انجام شد."
      : "پرداخت شما ناموفق بود",
  );

  getPayment(route.params.confirm);

  onMounted(() => {
    if (payment.value?.formatted_type !== "شارژ حساب") cartStore.removeData();
  });
</script>
