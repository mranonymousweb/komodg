<template>
  <div class="gi-trending-slider group h-full cursor-pointer">
    <div class="gi-all-product-block h-full w-full px-[12px]">
      <nuxt-link class="!h-full" :to="`/products/${code}/${slug}`">
        <div
          class="gi-all-product-inner relative mr-[1px] flex !h-full flex-wrap items-center overflow-hidden rounded-6 border-[1px] border-solid border-[#eee] bg-[#fff] p-[15px]"
        >
          <div class="gi-pro-image-outer basis-[70px]">
            <div class="gi-pro-image overflow-hidden">
              <div class="image">
                <img
                  class="main-image max-h-[70px] w-full rounded-6"
                  :src="img"
                  alt="Product"
                />
              </div>
            </div>
          </div>
          <div
            class="gi-pro-content w-[calc(100%-70px)] basis-[calc(100%-70px)] pr-[15px]"
          >
            <h5 class="gi-pro-title text-[16px]">
              <div
                class="font-Poppins block overflow-hidden text-ellipsis whitespace-nowrap text-[14px] font-medium capitalize leading-[24px] tracking-[0.2px] text-[#777]"
              >
                {{ name }}
              </div>
            </h5>
            <h6
              class="gi-pro-title mb-[5px] block overflow-hidden text-ellipsis whitespace-nowrap text-[12px] font-normal capitalize leading-[24px] tracking-[0.3px] text-[#777]"
            >
              <div class="text-[#999] hover:text-primary">
                <div class="line-clamp-2" v-html="desc" />
              </div>
            </h6>
            <div class="gi-pro-rat-price">
              <div class="gi-pro-rat-pri-inner">
                <span class="gi-price flex flex-col text-[14px] text-primary">
                  <template v-if="isSale && offerPrice">
                    <span
                      class="new-price pl-3 text-[14px] font-bold text-[#4b5966]"
                    >
                      {{ formatNumber(offerPrice) }} تومان
                    </span>
                    <span
                      class="old-price text-[14px] text-[#777] line-through"
                    >
                      {{ formatNumber(price) }} تومان
                    </span>
                  </template>
                  <span
                    v-else
                    class="new-price mr-[7px] text-[14px] font-bold text-[#4b5966]"
                  >
                    {{ formatNumber(price) }} تومان
                  </span>
                </span>
              </div>
            </div>
            <base-btn
              v-if="hasCartBtn"
              title="اضافه به سبد خرید"
              class="add-to-cart !absolute bottom-[10px] left-[10px] flex items-center justify-center border-[1px] border-solid border-[#eee] bg-[#fff] group-hover:opacity-100 md:opacity-0"
              size="sm"
              :loading="loadingOrder"
              square
              @click.prevent="() => emit('order')"
            >
              <nuxt-icon
                :name="isOrdered ? 'mdi:basket' : 'mdi:basket-outline'"
                class="text-[18px] leading-[0] text-[#777]"
                :class="isOrdered ? 'text-primary' : 'text-[#4b5966]'"
              />
            </base-btn>
          </div>
        </div>
      </nuxt-link>
    </div>
  </div>
</template>

<script setup>
  const emit = defineEmits(["order"]);

  defineProps({
    name: {
      type: String,
      default: "",
    },
    desc: {
      type: String,
      default: "",
    },
    offerPrice: {
      type: String,
      default: "",
    },
    /**
     *
     */
    isOrdered: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    loadingOrder: {
      type: Boolean,
      default: false,
    },
    isSale: {
      type: Boolean,
      default: false,
    },
    price: {
      type: String,
      default: "",
    },
    img: {
      type: String,
      default: "",
    },
    slug: {
      type: String,
      default: "",
    },
    code: {
      type: String,
      default: "",
    },
    hasCartBtn: {
      type: Boolean,
      default: false,
    },
  });
</script>
