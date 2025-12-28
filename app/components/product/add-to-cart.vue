<template>
  <base-skeleton v-if="loading" height="388px" width="334px" />

  <base-card
    v-else
    v-model="vModel"
    elevation="0"
    order="2"
    order-lg="1"
    class="background sticky top-1 !border-2 !border-solid !border-primary"
    :class="border ? 'border-style-card px-6 py-5' : ''"
  >
    <base-card-text class="m-0 !p-0 text-dark-gray">
      <base-row no-gutters class="items-center">
        <base-col cols="12" lg="8" class="flex items-center pb-6 text-16">
          <nuxt-icon name="mdi:star" size="20" class="bg-yellow" />
          <div>
            <p class="pr-2 text-16"> {{ rate }} از 5 </p>
          </div>

          <p v-if="point" class="pr-2 text-16">
            ({{ formatNumber(+point) }}
            <span class="pr-1"> امتیاز) </span>
          </p>
        </base-col>
        <base-col
          cols="12"
          lg="4"
          class="flex items-center justify-end pb-6 text-16"
        >
          {{ formatNumber(+review) }} نظر
        </base-col>
        <base-col cols="12" lg="3">
          <base-img :src="src" :aspect-ratio="1 / 1" class="rounded-8" />
        </base-col>
        <base-col cols="12" lg="9">
          <h3 class="mr-6 text-12 font-bold">
            {{ title }}
          </h3>
        </base-col>
        <base-col
          v-if="guarantee !== ''"
          cols="12"
          lg="6"
          class="flex items-center py-6 md:justify-center"
        >
          <elements-title-box-item-5
            :title="guarantee"
            :custom_class="true"
            src="svg/guarantee.svg"
            :loading="false"
          />
          <!-- :classes="'text-16 font-extra-bold text-dark-gray'" -->
        </base-col>
        <base-col cols="12" lg="6" class="flex justify-end py-6">
          <base-chip
            v-if="variant && onSale"
            color="tomato"
            class="h-[30px] w-[40px] rounded-32 bg-tomato text-white"
          >
            {{ discountPercentage }}%
          </base-chip>
        </base-col>
        <base-col
          v-if="onSale"
          cols="12"
          class="position-relative flex justify-center pb-2 text-center"
        >
          <p class="position-relative text-16 font-bold text-dark-gray">
            <span class="line-through">
              {{ formatNumber(+price) }}
            </span>
            <span class="pr-1 font-normal"> تومان </span>
          </p>
        </base-col>
        <base-col
          cols="12"
          class="flex justify-center pb-4 text-20 font-bold text-dark-gray"
        >
          <template v-if="variant">
            {{ offerPrice ? formatNumber(+offerPrice) : formatNumber(+price) }}
            <span class="pr-1 text-16 font-normal"> تومان </span>
          </template>
          <template v-else>
            <span class="text-16">ناموجود</span>
          </template>
        </base-col>

        <client-only>
          <base-col
            v-if="vModel == undefined || vModel == 0"
            cols="12"
            class="flex flex-col justify-center rounded-12"
          >
            <base-btn
              elevation="0"
              block
              large
              :disabled="!variant"
              :loading="countLoading || loading"
              class="rounded-16 bg-primary text-white"
              @click="addToCart"
            >
              افزودن به سبد خرید
            </base-btn>
          </base-col>
          <base-col v-else>
            <base-row no-gutters>
              <base-col cols="6" class="pl-2">
                <product-count-controller
                  v-model="vModel"
                  class="h-[48px]"
                  troller
                  :loading="countLoading"
                  :variant="variant"
                />
              </base-col>
              <base-col cols="6" class="pr-2">
                <base-btn
                  outlined
                  block
                  large
                  class="primary-text rounded-6 bg-primary"
                  @click="routeToCart"
                >
                  سبد خرید
                </base-btn>
              </base-col>
            </base-row>
          </base-col>
        </client-only>
      </base-row>
    </base-card-text>
  </base-card>
</template>

<script setup>
  const vModel = defineModel({
    type: Number,
    default: null,
  });

  const emit = defineEmits(["addToCart"]);

  const props = defineProps({
    /**
     *the entire object of the selected variant
     */
    variant: {
      type: [Object, undefined],
      default: undefined,
    },
    /**
     *the title of the item
     */
    title: {
      type: String,
      default: "",
    },
    /**
     * the price of the item
     */
    price: {
      type: String,
      default: "",
    },
    /**
     * the offerPrice of the item
     */
    offerPrice: {
      type: String,
      default: "",
    },
    /**
     * the onSale of the item
     */

    onSale: {
      type: Boolean,
      default: false,
    },

    /**
     * the point of the item
     */
    point: {
      type: String,
      default: "",
    },

    /**
     * the guarantee of the item
     */
    guarantee: {
      type: String,
      default: "",
    },
    /**
     * the border color of the item
     */
    border: {
      type: Boolean,
      default: false,
    },
    /**
     * the rate of the item
     */
    rate: {
      type: String,
      default: "",
    },
    /**
     * the review of the item
     */
    review: {
      type: String,
      default: "",
    },
    /**
     *  the url of the image of the  elements-title-box-item-2
     */
    src: {
      type: String,
      default: "/img/default.jpg",
    },

    /**
     * the skeleton loader element
     */
    loading: {
      type: Boolean,
      default: false,
    },

    /**
     * the count loader element
     */
    countLoading: {
      type: Boolean,
      default: false,
    },
  });

  const router = useRouter();

  const discountPercentage = computed(() => {
    if (props.offerPrice && props.price) {
      const originalPrice = +props.price;
      const discountedPrice = +props.offerPrice;

      if (originalPrice > 0) {
        const discount = Math.round(
          ((originalPrice - discountedPrice) / originalPrice) * 100,
        );

        return discount > 0 ? discount : null;
      }
    }

    return null;
  });

  const routeToCart = () => {
    router.push("/cart");
  };

  const addToCart = () => {
    emit("addToCart");
  };
</script>

<style lang="scss" scoped>
  .background {
    @apply glass;
    box-shadow: 0px 20px 40px 0px #0000001a;
  }
</style>
