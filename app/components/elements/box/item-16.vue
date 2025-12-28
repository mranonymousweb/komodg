<template>
  <base-row>
    <base-col
      v-if="$display.smAndUp"
      cols="12"
      sm="5"
      class="pl- mb-8 flex items-center justify-end sm:mb-0"
    >
      <base-img
        :src="img"
        :aspect-ratio="1 / 1"
        max-width="300px"
        class="ml-7 w-full rounded-16"
      />
    </base-col>
    <base-col cols="12" sm="7">
      <div
        class="sm:justify-space-between flex h-full flex-col items-center sm:items-start"
      >
        <div class="mb-5 w-full text-center sm:mb-2 sm:text-start">
          <h1 class="text-20 font-bold text-dark-gray sm:text-32">{{
            title
          }}</h1>
        </div>
        <div
          class="mb-5 text-center text-16 leading-24 text-black sm:mb-24 sm:text-start"
          v-html="desc"
        />
        <ul
          class="list-position justify-space-between mb-8 flex w-full px-4 sm:block sm:px-0"
        >
          <li
            v-for="detail in details"
            :key="detail"
            class="text-16 leading-24"
          >
            <span>{{ detail }}</span>
          </li>
        </ul>
        <base-img
          v-if="$display.xsAndDown"
          :src="img"
          :aspect-ratio="1 / 1"
          class="mb-8 w-full rounded-16"
          max-width="250px"
        />
        <div class="w-full">
          <div class="fit-width mb-8 flex-col items-start sm:flex">
            <div class="text-center" :class="[!offerPrice ? 'opacity' : '']">
              <p
                class="text-decoration-leading-through product-text-text text-12 font-extrabold leading-18"
              >
                {{ priceFormatted }} تومان
              </p>
            </div>
            <div class="text-center">
              <p class="text-18 font-extrabold leading-25 text-dark-gray">
                {{ offerPrice ? offerPriceFormatted : priceFormatted }} تومان
              </p>
            </div>
          </div>
          <div class="flex w-full gap-2 sm:w-[75%] md:w-1/2">
            <base-btn
              flat
              class="button primary-bg softBlue-outlined-btn w-1/2 text-16 font-bold text-white"
              height="48px"
              :rounded="$display.smAndDown ? '12px' : '16px'"
              >خرید</base-btn
            >
            <base-btn
              flat
              class="button-border transparent-bg primary-outlined-btn w-1/2 text-16 font-bold text-primary"
              height="48px"
              text
              :rounded="$display.smAndDown ? '12px' : '16px'"
              >سفارشی سازی</base-btn
            >
          </div>
        </div>
      </div>
    </base-col>
  </base-row>
</template>

<script>
  export default {
    props: {
      /**
       * the src of image
       */
      img: {
        type: String,
        required: true,
      },

      /**
       * title of the product
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * the text of the product
       */
      desc: {
        type: String,
        required: true,
      },

      /**
       * the detials ad list item
       */
      details: {
        type: Object,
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
    },

    computed: {
      priceFormatted() {
        return new Intl.NumberFormat().format(this.price);
      },

      offerPriceFormatted() {
        return new Intl.NumberFormat().format(this.offerPrice);
      },
    },
  };
</script>

<style lang="scss">
  .button-border {
    border: 2px solid var(--primary);
  }
</style>
