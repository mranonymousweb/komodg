<template>
  <div>
    <div class="gi-cart-content">
      <div class="gi-cart-inner">
        <div class="flex w-full flex-wrap">
          <div class="table-content cart-table-content w-full">
            <table class="w-full bg-[#fff]">
              <thead
                class="max-[767px]:absolute max-[767px]:m-[-1px] max-[767px]:h-[1px] max-[767px]:w-[1px] max-[767px]:overflow-hidden max-[767px]:border-[0] max-[767px]:p-[0]"
              >
                <tr class="border-b-[2px] border-solid border-[#eee] bg-[#fff]">
                  <th
                    v-for="(item, index) in myHeaders"
                    :key="index"
                    class="whitespace-nowrap px-[14px] pb-[12px] pt-[15px] text-right align-middle text-[15px] font-medium capitalize tracking-[0] text-[#4b5966]"
                  >
                    {{ item.title }}
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item, index) in variations"
                  :key="index"
                  class="border-b-[1px] border-solid border-[#eee] max-[767px]:mb-[15px] max-[767px]:block max-[767px]:border-[1px]"
                >
                  <td
                    data-label="Product"
                    class="gi-cart-pro-name w-[40%] px-[14px] py-[15px] text-right text-[16px] text-[#4b5966] max-[767px]:flex max-[767px]:w-full max-[767px]:items-center max-[767px]:justify-between max-[767px]:border-b-[1px] max-[767px]:border-solid max-[767px]:border-[#eee] max-[767px]:px-[10px] max-[767px]:py-[8px] max-[767px]:text-[14px]"
                  >
                    <nuxt-link
                      :to="`/products/${item.product?.code}/${item.product?.slug}`"
                      class="flex items-center text-justify text-[14px] font-normal text-[#777]"
                    >
                      <img
                        class="gi-cart-pro-img mr-[15px] w-[60px] md:mr-0"
                        :src="item?.product?.image"
                        alt=""
                      />
                      {{ item?.product?.name }}
                    </nuxt-link>
                    <!-- todo-k-api : item?.variant?.attr" recode this after api shop base 71 -->
                    <div
                      v-for="(attr, key) in item?.variant?.attributes"
                      :key="key"
                    >
                      {{ attr }}
                    </div>
                  </td>
                  <td
                    data-label="Price"
                    class="gi-cart-pro-price px-[14px] py-[15px] text-[15px] font-medium text-[#4b5966] max-[767px]:flex max-[767px]:items-center max-[767px]:justify-between max-[767px]:border-b-[1px] max-[767px]:border-solid max-[767px]:border-[#eee] max-[767px]:px-[10px] max-[767px]:py-[8px] max-[767px]:text-[14px]"
                  >
                    <span class="amount tracking-[0.02rem]">
                      {{ formatNumber(item.price) }}
                      تومان
                    </span>
                  </td>
                  <td
                    data-label="Quantity"
                    class="gi-cart-pro-qty px-[14px] py-[15px] text-right text-[16px] text-[#4b5966] max-[767px]:flex max-[767px]:items-center max-[767px]:justify-between max-[767px]:border-b-[1px] max-[767px]:border-solid max-[767px]:border-[#eee] max-[767px]:px-[10px] max-[767px]:py-[8px] max-[767px]:text-[14px]"
                  >
                    <product-count-controller
                      v-model="item.count"
                      btnColor="black"
                      :variant="item?.variant"
                      :customClass="true"
                    />
                  </td>
                  <td
                    data-label="Total"
                    class="gi-cart-pro-subtotal px-[14px] py-[15px] text-[15px] font-medium text-[#4b5966] max-[767px]:flex max-[767px]:items-center max-[767px]:justify-between max-[767px]:border-b-[1px] max-[767px]:border-solid max-[767px]:border-[#eee] max-[767px]:px-[10px] max-[767px]:py-[8px] max-[767px]:text-[14px]"
                  >
                    {{ formatNumber(item.total_price) }}
                    تومان
                  </td>
                  <td
                    class="gi-cart-pro-remove w-[90px] px-[14px] py-[15px] text-right text-[16px] text-[#4b5966] max-[767px]:flex max-[767px]:items-center max-[767px]:justify-between max-[767px]:border-b-[1px] max-[767px]:border-solid max-[767px]:border-[#eee] max-[767px]:px-[10px] max-[767px]:py-[8px] max-[767px]:text-[14px]"
                  >
                    <base-btn
                      variant="text"
                      color="black"
                      class="mx-auto my-[0] text-[22px]"
                      @click="removeVariant(item.variant)"
                    >
                      <nuxt-icon name="mdi:trash-can" />
                    </base-btn>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="flex w-full flex-wrap">
            <div class="w-full">
              <div class="gi-cart-update-bottom flex justify-end pt-[30px]">
                <button
                  type="button"
                  class="gi-btn-2 relative inline-flex items-center overflow-hidden rounded-[5px] border-[0] bg-[#5caf90] px-[15px] py-[10px] text-center text-[14px] font-medium tracking-[0] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff] max-[767px]:px-[10px] max-[767px]:py-[6px] max-[767px]:text-[13px]"
                  @click="checkout"
                >
                  ادامه خرید
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- <div class="sticky top-4">
    <base-card
      :class="[
        $display.mdAndUp ? 'border-2 border-light-gray-2' : '',
        isTransparent ? 'bg-transparent' : '',
      ]"
      class="py-8 md:px-6"
    >
      <base-card-text class="!p-0">
        <cart-summery-content :cart="cart" />
        <base-row no-gutters class="p-0">
          <base-col cols="12">
            <base-btn
              v-if="!$display.smAndDown && hasBtn"
              dark
              class="text-white rounded-12 w-full bg-primary"
              large
              block
              :loading="cartStore.loading || loading"
              @click="next"
            >
              <p class="font-bold text-16">تکمیل خرید</p>
            </base-btn>
          </base-col>
        </base-row>
      </base-card-text>
    </base-card>
  </div> -->
</template>

<script setup>
  const emit = defineEmits(["routeToCheckout", "remove"]);

  // const emit = defineEmits(["payBtn"]);

  defineProps({
    variations: {
      type: Array,
      default: () => [],
    },
  });

  // const taxDialog = ref(false);

  // const showDialog = ref(false);
  const myHeaders = [
    {
      title: "محصول",
    },
    {
      title: "قیمت",
    },
    {
      title: "تعداد",
    },
    {
      title: "مجموع",
    },
  ];

  const checkout = () => {
    emit("routeToCheckout");
  };

  const removeVariant = (variant) => {
    emit("remove", variant);
  };

  // function next() {
  //   if (userStore?.user?.id) {
  //     if (router.currentRoute.value.path === "/cart/completion") {
  //       emit("payBtn");
  //     } else {
  //       router.push("/cart/address");
  //     }
  //   } else {
  //     toast.warning("برای ادامه فرآیند لطفا ابتدا وارد سایت شوید");
  //     router.push({
  //       path: "/login",
  //       query: { from: "/cart/address" },
  //     });
  //   }
  // }

  // function openTax() {
  //   taxDialog.value = true;
  // }
</script>

<style lang="scss" scoped></style>
