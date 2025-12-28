<template>
  <div>
    <div
      class="gi-deal-block mx-[-12px]"
      data-aos="fade-up"
      data-aos-duration="2000"
      data-aos-delay="300"
    >
      <div class="deal-slick-carousel gi-product-slider flex">
        <div class="gi-product-content flex h-full px-[12px]">
          <div
            class="gi-product-inner flex cursor-pointer flex-col overflow-hidden border-[1px] border-solid border-[#eee] transition-all duration-[0.3s] ease-in-out"
          >
            <div
              class="gi-pro-image-outer ease relative z-[11] transition-all delay-[0s] duration-[0.3s]"
            >
              <div class="gi-pro-image overflow-hidden">
                <div
                  class="image pointer-events-none relative block overflow-hidden"
                >
                  <span class="veg label max-[991px]:hidden">
                    <span class="dot" />
                  </span>
                  <img
                    class="main-image ease max-w-full transition-all delay-[0s] duration-[0.3s]"
                    :src="src"
                    :aspectRatio="1 / 1"
                    max-height="250px"
                    max-width="250px"
                    height="250px"
                    alt="Product"
                  />
                  <div
                    class="absolute left-[0] top-[0] z-[1] flex w-full justify-center"
                  >
                    <span class="veg label max-[991px]:hidden">
                      <span class="dot" />
                    </span>
                    <img
                      :aspectRatio="1 / 1"
                      max-height="250px"
                      max-width="250px"
                      height="250px"
                      class="hover-image ease absolute left-[0] top-[0] z-[1] opacity-[0] transition-all delay-[0s] duration-[0.3s]"
                      :src="hoverSrc"
                      alt="Product"
                    />
                  </div>
                </div>
                <span
                  class="flags absolute right-[10px] top-[10px] z-[2] flex flex-col p-[0]"
                >
                  <span
                    class="flags absolute right-[10px] top-[10px] z-[2] flex flex-col p-[0]"
                  >
                    <span
                      v-if="isSale"
                      class="sale relative flex items-center rounded-[5px] bg-[#ff7070] px-[10px] py-[5px] text-left text-[11px] font-medium uppercase leading-[12px] tracking-[0.5px] text-[#fff]"
                    >
                      تخفیف
                    </span>
                  </span>
                </span>
                <div
                  v-if="isButtons"
                  class="gi-pro-actions absolute bottom-[0] right-[10px] top-[10px] z-[9] mx-auto my-[0] flex flex-col items-center opacity-0 transition-all duration-[0.3s] ease-in-out max-[991px]:right-[10px] max-[991px]:opacity-[1]"
                >
                  <base-btn
                    class="gi-btn-group wishlist my-[2px] flex h-[30px] w-[30px] items-center justify-center border-[1px] border-solid border-[#eee] bg-[#fff] text-[#fff] transition-all duration-[0.3s] ease-in-out"
                    title="اضافه به علاقه‌مندی ها"
                    :loading="loadingWishlist"
                    @click.prevent="() => emit('toggleWishList')"
                  >
                    <nuxt-icon
                      :name="
                        isLiked ? 'mdi-cards-heart' : 'mdi-cards-heart-outline'
                      "
                      size="24"
                      :class="
                        isLiked ? 'bg-red-500 text-primary' : 'text-[#4b5966]'
                      "
                      class="leading-[10px] text-[#777] transition-all duration-[0.3s] ease-in-out hover:text-[#fff]"
                    />
                  </base-btn>
                  <base-btn
                    href="javascript:void(0)"
                    class="gi-btn-group compare my-[2px] flex h-[30px] w-[30px] items-center justify-center border-[1px] border-solid border-[#eee] bg-[#fff] text-[#fff] transition-all duration-[0.3s] ease-in-out"
                    title="مقایسه با محصولات مشابه"
                    @click.prevent="() => emit('compare')"
                  >
                    <nuxt-icon
                      name="mdi:repeat"
                      size="24"
                      class="leading-[10px] text-[#777] transition-all duration-[0.3s] ease-in-out hover:text-[#fff]"
                    />
                  </base-btn>
                  <!-- <base-btn
                    href="javascript:void(0)"
                    title="مشاهده جزئیات"
                    class="gi-btn-group quickview transition-all duration-[0.3s] ease-in-out h-[30px] w-[30px] my-[2px] flex items-center justify-center text-[#fff] bg-[#fff] border-[1px] border-solid border-[#eee] modal-toggle"
                    :loading="loadingOrder"
                    @click.prevent="() => emit('order')"
                  >
                    <nuxt-icon
                      size="24"
                      name="mdi:eye"
                      class="transition-all duration-[0.3s] ease-in-out text-[#777] leading-[10px]"
                      :class="isOrdered ? 'text-primary' : 'text-[#4b5966]'"
                    />
                  </base-btn> -->
                  <base-btn
                    href="javascript:void(0)"
                    title="اضافه به سبد خرید"
                    class="gi-btn-group add-to-cart my-[2px] flex h-[30px] w-[30px] items-center justify-center border-[1px] border-solid border-[#eee] bg-[#fff] text-[#fff] transition-all duration-[0.3s] ease-in-out"
                    :loading="loadingOrder"
                    @click.prevent="() => emit('order')"
                  >
                    <nuxt-icon
                      :name="isOrdered ? 'mdi:basket' : 'mdi:basket-outline'"
                      size="24"
                      class="leading-[10px] text-[#777] transition-all duration-[0.3s] ease-in-out hover:text-[#fff]"
                      :class="isOrdered ? 'text-primary' : 'text-[#4b5966]'"
                    />
                  </base-btn>
                </div>
                <div
                  class="gi-pro-option absolute bottom-[10px] left-[0] right-[0] z-[9] mx-auto my-[0] flex w-full justify-between px-[20px] pt-[20px] opacity-0 transition-all duration-[0.3s] ease-in-out max-[991px]:bottom-[0] max-[991px]:opacity-[1]"
                >
                  <ul v-if="color.length" class="flex">
                    <li
                      v-for="(item, index) in color"
                      :key="index"
                      :style="{ backgroundColor: item.hex }"
                      class="mx-[2px] flex h-[15px] w-[15px] items-center justify-center border-[1px] border-solid border-[#eee] transition-all duration-[0.3s] ease-in-out"
                    >
                      <a
                        href="javascript:void(0)"
                        :style="{ backgroundColor: item.hex }"
                      />
                    </li>
                  </ul>
                  <ul class="flex">
                    <li class="float-left mr-[5px] inline-block cursor-pointer">
                      <a
                        href="javascript:void(0)"
                        class="flex h-[18px] min-w-[20px] items-center justify-center bg-[#f7f7f7] p-[3px] text-[12px] font-normal capitalize leading-[24px] text-[#777]"
                        >s</a
                      >
                    </li>
                    <li class="float-left inline-block cursor-pointer">
                      <a
                        href="javascript:void(0)"
                        class="flex h-[18px] min-w-[20px] items-center justify-center bg-[#f7f7f7] p-[3px] text-[12px] font-normal capitalize leading-[24px] text-[#777]"
                        >m</a
                      >
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div
              class="gi-pro-content relative z-[10] flex h-full flex-col p-[20px] text-right"
            >
              <h6
                class="gi-pro-stitle mb-[10px] text-[13px] font-normal capitalize leading-[1.2] text-[#999]"
              >
                {{ title }}
              </h6>
              <h5 class="gi-pro-title mb-[10px] h-full text-[16px]">
                <div
                  class="font-Poppins block text-[14px] font-normal capitalize leading-[22px] tracking-[0.85px] text-[#4b5966] hover:text-primary"
                >
                  <div class="line-clamp-2" v-html="desc" />
                </div>
              </h5>

              <div class="gi-pro-rat-price mb-[0] mt-[5px] flex flex-col">
                <span class="gi-pro-rating relative mb-[10px] opacity-[0.7]">
                  <form-rating v-model="rateComputed" hideDetails disabled />
                </span>
                <span class="gi-price">
                  <template v-if="isSale && offerPrice">
                    <span
                      class="new-price mr-[7px] text-[14px] font-bold text-[#4b5966]"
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
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    title: {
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
    isSale: {
      type: Boolean,
      default: false,
    },
    price: {
      type: String,
      default: "",
    },
    src: {
      type: String,
      default: "",
    },
    /**
     *
     */
    color: {
      type: Array,
      default: () => [],
    },
    hoverSrc: {
      type: String,
      default: "",
    },
    isButtons: {
      type: Boolean,
      default: true,
    },
    rate: {
      type: [String, Number],
      default: "",
    },
  });

  const rateComputed = computed(() => props?.rate || 0);
</script>
