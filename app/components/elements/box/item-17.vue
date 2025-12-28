<template>
  <div class="item-product h-full rounded-16 bg-white p-4 sm:p-7 sm:pb-8">
    <base-row>
      <base-col
        cols="6"
        sm="12"
        class="flex items-center justify-center pb-0 sm:items-start"
      >
        <base-img
          :src="img"
          :aspect-ratio="1 / 1"
          class="rounded-16"
          max-width="220px"
        />
      </base-col>
      <base-col
        cols="6"
        sm="12"
        class="ailgn-start justify-space-between flex flex-col sm:block sm:py-0"
      >
        <div class="mt-0 text-right sm:mt-4 sm:text-center">
          <b
            class="two-leading-text height-50 text-16 font-extrabold leading-24 text-dark-gray"
            >{{ title }}</b
          >
        </div>
        <div
          class="height-68 my-3 flex flex-wrap items-center justify-start gap-1 sm:my-0 sm:justify-center md:mt-2"
        >
          <span
            v-if="isSpecial"
            class="product-special-bg rounded-16 px-2 py-1 text-12 leading-18 text-white sm:px-4 sm:py-2 sm:text-14"
          >
            ویژه
          </span>
          <span
            class="secondary-bg rounded-16 px-2 py-1 text-12 leading-18 text-white sm:px-4 sm:py-2 sm:text-14"
            >{{ sell }} فروش</span
          >
          <span
            class="secondary-bg rounded-16 px-2 py-1 text-12 leading-18 text-white sm:px-4 sm:py-2 sm:text-14"
          >
            {{ score }} امتیاز</span
          >
        </div>
        <div class="fit-width sm:mt-2 md:mt-6">
          <div class="text-center" :class="[!offerPrice ? 'opacity-0' : '']">
            <p
              class="text-decoration-leading-through product-text-text mb-1 text-12 font-extrabold leading-18"
            >
              {{ priceFormated }} تومان
            </p>
          </div>
          <div class="text-center">
            <p class="text-18 font-extrabold leading-25 text-dark-gray">
              {{ offerPrice ? offerPriceFormated : priceFormated }} تومان
            </p>
          </div>
        </div>
      </base-col>
      <base-col cols="12" class="pt-0">
        <base-btn
          variant="solo"
          height="48"
          class="secondary-bg softBlue-outlined-btn mt-3 w-full rounded-12 text-justify text-14 font-normal leading-16 sm:text-14 sm:leading-20"
          color="white"
          :to="pageAddress"
        >
          مشاهده و خرید
        </base-btn>
      </base-col>
    </base-row>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * address of img on product item
       */
      img: {
        type: String,
        required: true,
      },

      /**
       * title of the product in belive image
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * total product sales
       */
      sell: {
        type: Number,
        required: true,
      },

      /**
       * score of the product
       */
      score: {
        type: Number,
        required: true,
      },

      /**
       * the original price of the product
       */
      price: {
        type: String,
        required: true,
      },

      /**
       * discounted price of the product
       */
      offerPrice: {
        type: String,
        default: null,
      },

      /**
       * This sets the product is special or not
       */
      isSpecial: {
        type: Boolean,
        default: false,
      },

      /**
       * go to new product detail by this url
       */
      pageAddress: {
        type: String,
        default: "#",
      },
    },

    data() {
      return {
        page: `/products/${this.pageAddress}`,
      };
    },

    computed: {
      priceFormated() {
        return new Intl.NumberFormat().format(this.price);
      },

      offerPriceFormated() {
        return new Intl.NumberFormat().format(this.offerPrice);
      },
    },
  };
</script>

<style lang="scss">
  .item-product .base-btn__content {
    font-weight: 400 !important;
  }
  .item-product .opacity-0 {
    opacity: 0;
  }
</style>

<style scoped lang="scss">
  .item-product .height-68 {
    height: 68px;
  }
  @media screen and (max-width: 600px) {
    .item-product .fit-width {
      width: fit-content;
    }
  }
</style>
