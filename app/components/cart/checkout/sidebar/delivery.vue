<template>
  <div>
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
              روش های ارسال
            </h3>
          </div>
        </template>
        <div class="gi-sb-block-content mt-[15px]">
          <div class="gi-checkout-del">
            <div
              class="gi-del-desc mb-[15px] block text-[14px] font-light leading-[0] leading-[24px] text-[#777]"
            >
              لطفاً روش حمل و نقل مورد نظر را برای این سفارش انتخاب کنید.
            </div>
            <!-- <form action="#"> -->
            <cart-send-type
              v-model="sendType"
              :sendTypes="sends"
              :loading="loadingSend"
            />

            <!-- </form> -->
          </div>
        </div>
      </base-collapse-card>
    </div>
  </div>
</template>

<script setup>
  // import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useCartStore } from "@/stores/cart";

  ///// imports /////

  ///// page meta /////

  const props = defineProps({
    sends: {
      type: Array,
      default: () => [],
    },
    loadingSend: {
      type: Boolean,
      default: false,
    },
  });

  ///// v-models /////
  // const { model, schema } = useGlobalSchema({
  //   fullName: {
  //     type: "form-text-area",
  //     height: "100px",
  //     placeholder: "نظرات",
  //     variant: "outlined",
  //     class:
  //       "bg-transparent  text-[#4b5966]  py-[10px] px-[15px] mb-[0] w-full outline-[0] text-[14px] block rounded-[5px]",
  //     col: { cols: 12 },
  //     rounded: "8px",
  //   },
  // });
  ///// props/emits /////

  ///// refs /////
  const isShow = ref(true);
  const cartStore = useCartStore();
  const sendType = ref({});

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////
  watch(
    () => sendType,
    (val) => {
      cartStore.send_type = val.value || null;

      cartStore.send_price = val.value?.value ? +val.value?.value : 0;
      cartStore.payable_price = +cartStore.total_price + cartStore.send_price;
    },
    { deep: true },
  );

  watch(
    () => props.sends,
    () => {
      if (!props.sends.length) return;

      sendType.value = cartStore.send_type || props.sends[0];
    },
  );
  ///// lifecycle /////
</script>
