<template>
  <div class="gi-new-block group mx-[-22px]">
    <nuxt-link
      class=""
      :to="`/products/${code}/${slug}`"
    >
      <div class="flex px-[12px] max-[375px]:m-auto max-[375px]" style="width: 300px;">
        <div
          class="gi-product-inner flex w-full cursor-pointer flex-col overflow-hidden rounded-[5px] !rounded-b-12 rounded-t-12 border-[1px] border-solid border-[#eee] transition-all duration-[0.3s] ease-in-out"
        >
          <div
            class="gi-pro-image-outer ease relative z-[11] transition-all delay-[0s] duration-[0.3s]"
          >
            <div class="gi-pro-image overflow-hidden rounded-t-12">
              <div
                :class="hasImageHover && 'image'"
                class="pointer-events-none relative block overflow-hidden"
              >
                <span class="veg max-[991px]:hidden">
                  <!-- timer discount -->
                  <div
                    v-if="isDiscountValid"
                    dir="rtl"
                    class="absolute left-0 top-0 z-[2] flex items-center justify-end rounded-br-[5px] rounded-tl-[5px] bg-light-gray-2 px-[10px] pt-1 text-[#fff]"
                  >
                    <discount-timer
                      :dateTo="props.saleDeadline"
                      :fromDate="props.saleStart"
                      textColor="text-[#ff7070]"
                      :isDiscountValid="isDiscountValid"
                    />
                  </div>
                  <span class="dot" />
                </span>
                <div class="relative">
                  <!-- <base-btn
                    class="gi-btn-group !absolute right-2 top-2 !z-100 h-[30px] !min-h-0 w-[30px] rounded-[5px] border-[1px] border-solid border-[#eee] !bg-transparent text-white"
                    title="اضافه به علاقه‌مندی ها"
                    :loading="loadingWishlist"
                    @click.stop.prevent="() => emit('toggleWishList')"
                  >
                    <nuxt-icon
                      :name="
                        isLiked ? 'mdi-cards-heart' : 'mdi-cards-heart-outline'
                      "
                      size="24px"
                      :class="isLiked ? 'text-primary' : 'text-white'"
                    />
                  </base-btn> -->
                  <base-img
                    :src="img"
                    :aspectRatio="1 / 1"
                    class="main-image mx-auto h-full max-h-[300px] min-h-[200px] w-full transition-all delay-[0s] duration-[0.3s] ease-in-out group-hover:scale-110"
                    cover
                    alt="Product"
                  />
                  <span
                    v-if="!!status"
                    class="new-price absolute bottom-0 mb-2 ml-2 mr-[7px] rounded-12 p-2 text-14"
                    :class="statusClasses"
                  >
                    {{ status }}
                  </span>
                </div>

                <div
                  v-if="imgHover"
                  class="absolute left-[0] top-[0] z-[1] flex w-full justify-center"
                >
                  <img
                    :src="imgHover"
                    :aspectRatio="1 / 1"
                    max-height="250px"
                    max-width="250px"
                    height="250px"
                    class="ease max-h-[300px] min-h-[200px] opacity-[0] transition-all delay-[0s] duration-[0.3s]"
                    alt="Product"
                  />
                </div>
              </div>

              <span
                class="flags absolute right-0 top-0 z-[2] flex flex-col p-[0] uppercase"
              >
                <span
                  v-if="isSale"
                  class="sale relative flex items-center rounded-bl-[5px] rounded-tr-[5px] bg-[#ff7070] px-[10px] py-[5px] text-left text-[11px] font-medium uppercase leading-[12px] tracking-[0.5px] text-[#fff]"
                >
                  ویژه
                </span>
              </span>

              <div
                v-if="isButtons"
                class="gi-pro-actions absolute !top-2 bottom-[-10px] right-2 z-[9] mx-auto my-[0] transition-all duration-[0.3s] ease-in-out"
              >
                <base-btn
                  class="gi-btn-group h-[30px] !min-h-0 w-[30px] rounded-[5px] border-[1px] border-solid border-[#eee] !bg-transparent text-white"
                  title="اضافه به علاقه‌مندی ها"
                  :loading="loadingWishlist"
                  @click.prevent="() => emit('toggleWishList')"
                >
                  <nuxt-icon
                    :name="
                      isLiked ? 'mdi-cards-heart' : 'mdi-cards-heart-outline'
                    "
                    size="24px"
                    class="text-white"
                  />
                </base-btn>
                <base-btn
                  v-if="hasCompareBtn"
                  href="javascript:void(0)"
                  class="gi-btn-group compare group/compare mx-[2px] flex h-[30px] !min-h-0 w-[30px] items-center justify-center rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:!bg-white hover:!text-primary"
                  title="مقایسه با محصولات مشابه"
                  @click.prevent="() => emit('compare')"
                >
                  <nuxt-icon
                    name="mdi:repeat"
                    class="text-20 leading-[10px] text-[#777] transition-all duration-[0.3s] ease-in-out hover:!text-primary"
                  />
                </base-btn>
                <base-btn
                  v-if="hasCartBtn"
                  href="javascript:void(0)"
                  title="اضافه به سبد خرید"
                  class="gi-btn-group add-to-cart group/order mx-[2px] flex h-[30px] !min-h-0 w-[30px] items-center justify-center rounded-[5px] border-[1px] border-solid border-[#eee] bg-[#fff] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:!bg-white"
                  :loading="loadingOrder"
                  @click.prevent="() => emit('order')"
                >
                  <nuxt-icon
                    :name="isOrdered ? 'mdi:basket' : 'mdi:basket-outline'"
                    class="text-20 leading-[10px] transition-all duration-[0.3s] ease-in-out hover:!text-primary"
                    :class="isOrdered ? 'text-primary' : 'text-[#777]'"
                  />
                </base-btn>
              </div>
            </div>
          </div>

          <div
            class="rtl relative z-[10] flex flex-col border-t-[1px] border-solid border-[#eee] p-[20px] text-right"
          >
            <div class="flex">
              <h6
                v-for="(cat, index) in categories"
                :key="index"
                class="gi-pro-stitle mb-[10px] line-clamp-2 text-[13px] font-normal capitalize leading-[1.2] text-[#999]"
              >
                {{ cat.title }}/
              </h6>
            </div>

            <h5 class="gi-pro-title mb-[10px] text-[16px]">
              <div
                class="block text-justify text-18 font-semibold leading-[22px] text-black"
              >
                <div class="line-clamp-1" v-html="title" />
              </div>
            </h5>

            <div class="gi-pro-rat-price mb-[0] mt-[5px] flex flex-col">
              <!-- <span class="gi-pro-rating relative opacity-[0.7]">
                <form-rating
                  v-model="rateComputed"
                  hideDetails
                  disabled
                  customRate="!cursor-not-allowed"
                />
              </span> -->

              <span class="gi-price flex items-center">
                <div class="flex items-center gap-1">
                  <base-img
                    src="/icons/cash.png"
                    width="18px"
                    contain
                    height="18px"
                  />
                  <span class="text-16 font-bold text-[#4b5966]">اجاره :</span>
                </div>

                <template v-if="isSale && offerPrice">
                  <span
                    class="new-price mr-[7px] text-16 font-bold text-[#4b5966]"
                  >
                    {{ formatNumber(offerPrice) }}
                    <span class="text-12 font-normal">تومان</span>
                    {{ count ? `*${count} عدد` : "" }}
                  </span>
                  <span class="old-price text-[12px] text-[#777] line-through">
                    {{ formatNumber(price) }} تومان
                  </span>
                </template>

                <span
                  v-else
                  class="new-price mr-[7px] text-16 font-bold text-[#4b5966]"
                >
                  {{ formatNumber(price) }}
                  <span class="text-12 font-normal"> تومان</span>
                  {{ count ? ` * ${count} عدد` : "" }}
                </span>
              </span>
              <div v-if="location" class="mt-2 flex items-center gap-1">
                <base-img
                  src="/icons/pin.png"
                  width="16px"
                  contain
                  height="16px"
                />
                <div class="mt-1 text-13 text-[#4b5966]">
                  {{ location }}
                </div>
              </div>
              <div v-if="createdAt" class="mt-2 flex items-center gap-1">
                <base-img
                  src="/icons/clock.png"
                  width="16px"
                  contain
                  height="16px"
                />
                <div class="mt-1 text-13 text-[#4b5966]">
                  {{ formatTimeAgo(createdAt) }}
                </div>
              </div>

              <div v-if="hasBtn" class="mt-4 flex w-full justify-center gap-2">
                <base-btn
                  title="درخواست ویرایش "
                  :loading="loadingEditProduct"
                  class="!flex-1"
                  @click.prevent="() => emit('edit')"
                >
                  <span class="text-white">
                    {{ editText }}
                  </span>
                </base-btn>
                <base-btn
                  title="حذف آگهی"
                  :loading="removeLoading"
                  variant="outlined"
                  class="!flex-1"
                  @click.prevent="emit('remove')"
                >
                  <span>
                    {{ removeText }}
                  </span>
                </base-btn>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nuxt-link>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////

  const emit = defineEmits([
    "toggleWishList",
    "order",
    "compare",
    "edit",
    "remove",
  ]);

  const props = defineProps({
    /**
     *
     */
    img: {
      type: String,
      default: "",
    },
    /**
     *
     */
    imgHover: {
      type: String,
      default: "",
    },
    location: {
      type: String,
      default: "",
    },
    createdAt: {
      type: String,
      default: "",
    },
    hasImageHover: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    title: {
      type: String,
      default: "",
    },
    /**
     *
     */
    categories: {
      type: Array,
      default: () => [],
    },

    price: {
      type: String,
      default: "",
    },
    /**
     *
     */
    isSale: {
      type: [Boolean, Number, String],
      default: false,
    },
    /**
     *
     */
    rate: {
      type: [String, Number],
      default: "",
    },
    /**
     *
     */
    isLiked: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    loadingWishlist: {
      type: Boolean,
      default: false,
    },
    loadingEditProduct: {
      type: Boolean,
      default: false,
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
    /**
     *
     */
    isButtons: {
      type: Boolean,
      default: true,
    },
    code: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
    },

    offerPrice: {
      type: String,
      default: "",
    },

    saleDeadline: {
      type: String,
      default: "",
    },

    saleStart: {
      type: String,
      default: "",
    },
    count: {
      type: [Number, String],
      default: 0,
    },
    status: {
      type: String,
      default: null,
    },
    colors: {
      type: String,
      default: "",
    },
    hasCartBtn: {
      type: Boolean,
      default: false,
    },
    editText: {
      type: String,
      default: "ویرایش",
    },
    removeText: {
      type: String,
      default: "حذف آگهی",
    },
    hasBtn: {
      type: Boolean,
      default: false,
    },
    removeLoading: {
      type: Boolean,
      default: false,
    },
    hasCompareBtn: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  const rateComputed = computed(() => props?.rate || 0);

  const isDiscountValid = computed(() => {
    const now = new Date();
    const start = props.saleStart ? new Date(props.saleStart) : null;
    const end = props.saleDeadline ? new Date(props.saleDeadline) : null;

    if (!start || !end) return false;

    return now >= start && now <= end;
  });

  const statusClasses = computed(() => {
    const map = {
      "در انتظار تایید": "bg-yellow text-white",
      "تایید شده": "bg-primary text-white",
      "رد شده": "bg-tomato-red text-white",
      "رزرو شده": "bg-blue-haze text-white",
      "در حال استفاده": "bg-light-gray text-white",
    };

    return map[props.status] || "";
  });

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
