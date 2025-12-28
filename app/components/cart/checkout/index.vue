<template>
  <div class="gi-checkout-content">
    <div class="gi-checkout-inner">
      <div
        class="gi-checkout-wrap mb-[40px] rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] p-[30px] pb-[3px]"
      >
        <div class="gi-checkout-block gi-check-bill">
          <h3
            class="gi-checkout-title font-Montserrat relative mb-[26px] block text-[20px] font-semibold leading-[1.2] tracking-[0] text-[#4b5966] max-[575px]:text-[18px]"
          >
            جزئیات سفارش
          </h3>
          <div class="gi-bl-block-content">
            <form-radio-group
              :modelValue="vModelCheckout?.id"
              label="روش های پرداخت"
              class="gi-check-subtitle mb-[10px] text-[15px] font-medium leading-[1] tracking-[0] text-[#4b5966]"
              :row="$display.xsOnly ? false : true"
            >
              <form-radio
                v-for="(item, index) in checkoutRadios"
                :key="item.id ?? index"
                :modelValue="vModelCheckout?.id"
                :value="item?.id ?? 0"
                :label="item?.title"
                class="relative mb-[15px] inline-block cursor-pointer pl-[26px] leading-[16px] tracking-[0] text-[#777]"
                color="light-green"
                size="sm"
                @click="setCheckoutValue(item.id, item?.default_price)"
              />
            </form-radio-group>
            <div v-if="vModelCheckout?.id == 1">
              <div v-if="loadingAddress && !addresses.length">
                <base-skeleton
                  v-for="i in 2"
                  :key="i"
                  width="100%"
                  height="50px"
                  class="mb-5 rounded-12"
                />
              </div>
              <div v-else-if="addresses.length">
                <div
                  v-for="(item, index) in !loadingAddress ? addresses : 4"
                  :key="index"
                  class="w-full"
                  @click="selectId(item.id)"
                >
                  <cart-address
                    v-model="selectedAddress"
                    :item="item"
                    :counties="counties"
                    :loading="loadingAddress"
                    @deleteItem="deleteItem"
                    @getList="getUserAddresses(1, { noPaginate: true })"
                  />
                </div>
              </div>
              <div v-else class="my-8">
                <base-no-item>
                  <div class="flex flex-col items-center">
                    <span class="font-bold"> آدرسی برای انتخاب وجود ندارد</span>
                    <span> لطفا آدرس جدید وارد کنید. </span>
                  </div>
                </base-no-item>
              </div>
            </div>
            <form-container
              v-if="vModelCheckout?.id == 2"
              ref="form"
              class="w-full"
            >
              <div class="gi-check-bill-form mb-[2px]">
                <form-base :model="modelRegister" :schema="schemaRegister" />
              </div>
            </form-container>
          </div>
        </div>
      </div>
      <span class="gi-check-order-btn flex-end flex p-[0]">
        <base-btn
          class="gi-btn-2 !rounded-6 bg-[#5caf90] px-[15px] py-[10px] text-center text-[14px] font-medium text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
          :loading="loadingCart || cartStore.loading"
          @click="pay"
        >
          ثبت سفارش
        </base-btn>
      </span>
    </div>
  </div>
</template>

<script setup>
  import { useAddressApi } from "@/composables/models/address/api";
  import { useCartApi } from "@/composables/models/cart/api";
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useCartStore } from "@/stores/cart";
  import { useCountyStore } from "@/stores/county";

  // const vModelRegister = defineModel("register", {
  //   type: Object,
  //   default: () => ({}),
  // });

  const vModelCheckout = defineModel("checkout", {
    type: Object,
    default: () => ({}),
  });

  const form = ref(null);
  const cartStore = useCartStore();
  const countyStore = useCountyStore();
  const { updateCart, createPayCart, loadingCart } = useCartApi();
  const counties = ref("");
  const selectedAddress = ref(null);

  const getConfirmation = inject("getConfirmation");

  const checkoutRadios = [
    {
      title: "من از آدرس موجود می‌خواهم استفاده کنم",
      id: 1,
    },
    {
      title: "من از آدرس جدید می‌خواهم استفاده کنم",
      id: 2,
    },
  ];

  const { model: modelRegister, schema: schemaRegister } = useGlobalSchema({
    title: {
      type: "form-text-field",
      label: "عنوان",
      backgroundColor: "white",
      placeholder: "برای مثال: منزل، محل کار و ...",
      variant: "outlined",
      height: "2.75rem",
      rules: [rules.required],
      required: true,
      col: { cols: 6 },
    },
    postal_code: {
      type: "form-text-field",
      label: "کد پستی",
      backgroundColor: "white",
      variant: "outlined",
      height: "2.75rem",
      rules: [rules.numeric, rules.max(10, "کدپستی مجاز نیست")],
      col: { cols: 6 },
    },
    phone: {
      type: "form-text-field",
      label: "شماره همراه",
      backgroundColor: "white",
      placeholder: "شماره همراه خود را وارد کنید",
      variant: "outlined",
      height: "2.75rem",
      rules: [rules.required, rules.cellphone],
      required: true,
      col: { cols: 6 },
    },
    county_id: {
      type: "form-auto-complete",
      label: "شهر",
      itemText: "name",
      itemValue: "id",
      class: "text-dark-gry",
      noFetch: true,
      backgroundColor: "white",
      variant: "outlined",
      height: "2.75rem",
      items: computed(() => countyStore.counties),
      loading: false,
      rules: [rules.required],
      required: true,
      col: { cols: 6 },
    },
    address: {
      type: "form-text-field",
      label: "آدرس",
      backgroundColor: "white",
      variant: "outlined",
      placeholder: "آدرس خود را وارد کنید",
      height: "2.75rem",
      rules: [rules.required],
      required: true,
      col: { cols: 12 },
    },
  });

  // const setRegisterValue = (id, value) => {
  //   vModelRegister.value = { id, value };
  // };

  const setCheckoutValue = (id, value) => {
    vModelCheckout.value = { id, value };

    selectedAddress.value = "";
    const resetData = makeModel(schemaRegister);

    Object.entries(resetData).forEach(([key, value]) => {
      modelRegister[key] = value;
    });
  };

  const { getUserAddresses, addresses, loadingAddress, destroyAddress } =
    useAddressApi();

  countyStore.getCounties();

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const deleteItem = (id) => {
    getConfirmation("آیا از حذف آدرس مطمئن هستید؟", () => {
      destroyAddress(id);
      getUserAddresses(1, { noPaginate: true });
    });
  };

  const pay = async () => {
    try {
      if (!form.value?.validate?.() && !selectedAddress.value) throw 600;

      if (!cartStore.send_type) throw 636;

      if (!cartStore.pay_type) throw 637;

      const data = postPrepare(cartStore);

      const addressData = postPrepare(modelRegister);

      if (Array.from(addressData.entries())?.length) {
        data.append("address", JSON.stringify(modelRegister));
      } else data.append("address_id", selectedAddress.value);

      data.append("send_type_id", cartStore.send_type?.id);
      data.append("pay_type_id", cartStore.pay_type?.id);

      const res = await updateCart(data, cartStore.id, "update", false);

      if (res?.failed) return;

      const cardId = cartStore.id;

      const response = await createPayCart(cardId);

      if (response?.failed) return;

      showMessage(1003, "info");
      window.location.href = response.data.action;
    } catch (error) {
      showErrorMessage(error);
    }
  };

  ///// watchers /////

  ///// lifecycle /////
  getUserAddresses(null, { noPaginate: true });

  onMounted(() => {
    if (vModelCheckout.value?.id) return;

    vModelCheckout.value = {
      ...vModelCheckout.value,
      id: 1,
    };
  });
</script>
