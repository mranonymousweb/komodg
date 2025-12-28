<template>
  <div>
    <!-- Cart sidebar Start -->
    <div
      v-if="showCart"
      :class="showCart ? '' : 'hidden'"
      class="gi-side-cart-overlay fixed left-[0] top-[0] z-[17] h-screen w-full bg-[#000000cc]"
      @click="closeCartDialog"
    />
    <!-- id="gi-side-cart" -->
    <div
      :class="showCart ? 'gi-open-cart' : 'gi-side-cart'"
      class="gi-side-cart ease fixed left-0 right-auto top-[0] z-[17] block h-full w-[350px] overflow-auto bg-[#fff] px-[20px] pt-[15px] text-[14px] font-normal transition-all delay-0 duration-[0.5s] max-[480px]:w-[300px]"
    >
      <div
        class="gi-cart-inner relative z-[9] flex h-full flex-col justify-between"
      >
        <div class="gi-cart-top flex-1">
          <div class="gi-cart-title flex w-full flex-wrap justify-between">
            <span
              class="cart_title mb-[20px] text-[15px] font-semibold text-[#4b5966]"
            >
              سبد خرید من
            </span>
            <div
              class="gi-cart-close relative border-[0] text-[30px] leading-[20px] text-[#4b5966]"
              :class="showCart ? '' : 'gi-cart-close'"
              @click="closeCartDialog"
            >
              <nuxt-icon name="mdi:close" size="24" />
            </div>
          </div>
          <ul v-if="cartStore?.variations.length" class="gi-cart-pro-items">
            <li
              v-for="(item, index) in cartStore.variations"
              :key="index"
              class="mb-[15px] flex overflow-hidden rounded-6 border-[1px] border-solid border-[#eee] p-[15px]"
            >
              <div class="gi-pro-img flex grow-[1] basis-[20%] items-center">
                <img
                  :src="item?.product?.image"
                  class="mb-auto w-full"
                  alt="product"
                />
              </div>
              <div
                class="gi-pro-content relative grow-[1] basis-[70%] overflow-hidden pr-[15px]"
              >
                <p
                  class="cart-pro-title !line-clamp-1 block w-full overflow-hidden whitespace-normal text-[15px] font-normal leading-[18px] text-[#777]"
                >
                  {{ item?.product?.name }}
                </p>
                <!-- todo-k-api : item?.variant?.attr" recode this after api shop base 71 -->
                <div
                  v-for="(attr, key) in item?.variant?.attributes"
                  :key="key"
                >
                  {{ attr }}
                </div>
                <span class="cart-price mt-[5px] block flex text-[14px]">
                  <span class="text-[16px] font-semibold text-[#777]">
                    {{ formatNumber(item?.price) }}
                    تومان
                  </span>
                  <div class="mr-auto"> {{ item?.count }} x</div>
                </span>
                <div
                  class="qty-plus-minus relative mt-[7px] flex h-[35px] w-[85px] items-center justify-between overflow-hidden rounded-6 border-[1px] border-solid border-[#eee] py-[7px]"
                >
                  <product-count-controller
                    :variant="item.variant"
                    isGetVariantCount
                    class="!border-none"
                  />
                </div>
              </div>
              <base-btn
                variant="text"
                size="sm"
                color=""
                class="remove absolute left-0 top-0 text-[22px] leading-[15px] text-[#ff0000]"
                @click="remove(item.variant)"
              >
                ×
              </base-btn>
            </li>
          </ul>
          <div v-else class="gi-cart-leftside my-auto w-full px-[12px]">
            <base-no-item>
              <p class="mt-1 text-14 text-dark-gray">
                سبد خرید شما خالی است!
              </p>
            </base-no-item>
          </div>
        </div>
        <div class="gi-cart-bottom">
          <div
            class="cart-sub-total mt-[20px] flex flex-wrap justify-between border-t-[1px] border-solid border-[#eee] pb-[8px] pt-[0]"
          >
            <table class="cart-table table w-full">
              <tbody class="mt-[10px]">
                <tr>
                  <td class="p-[6px] font-medium text-[#777]"> قیمت کالاها </td>
                  <td class="p-[6px] text-left font-bold text-[#777]">
                    {{ formatNumber(cartStore?.total_price) }}
                    تومان
                  </td>
                </tr>
                <tr>
                  <td class="p-[6px] font-medium text-[#777]">هزینه ارسال</td>
                  <td class="p-[6px] text-left font-bold text-[#777]">
                    {{ formatNumber(cartStore?.send_price) }}
                    تومان
                  </td>
                </tr>
                <tr>
                  <td class="p-[6px] font-medium text-[#777]">جمع کل</td>
                  <td
                    class="primary-color p-[6px] text-left font-bold text-[#777]"
                  >
                    {{ formatNumber(cartStore?.payable_price) }}
                    تومان
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="cart_btn mb-[20px] flex justify-between">
            <base-btn
              class="gi-btn-1 relative block h-[40px] w-full overflow-hidden border-[0] bg-[#4b5966] px-[15px] py-[8px] text-center text-[14px] font-semibold uppercase leading-[22px] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-primary hover:text-[#fff]"
              @click="goToCartPage"
            >
              <span class="mx-auto text-center"> مشاهده سبد خرید</span>
            </base-btn>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const emit = defineEmits(["closeDialog", "removeItem", "routeToCartPage"]);

  defineProps({
    cartStore: {
      type: Object,
      default: () => {},
    },
    showCart: {
      type: Boolean,
      default: false,
    },
  });
  // const count = ref(0);

  const closeCartDialog = () => {
    emit("closeDialog");
  };

  const goToCartPage = () => {
    emit("routeToCartPage");
  };

  const remove = (variant) => {
    emit("removeItem", variant);
  };
</script>
