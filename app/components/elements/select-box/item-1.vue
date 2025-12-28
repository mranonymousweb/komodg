<template>
  <v-card
    v-if="loading"
    class="custom-border-style rounded-16"
    elevation="0"
    :width="width"
  >
    <v-skeleton-loader type="card-heading, list-item-two-line" />
  </v-card>
  <v-card
    v-else
    class="custom-bg-style cursor-pointer overflow-hidden rounded-16"
    :width="width"
    min-width="230px"
    :class="selected ? 'selected-bg' : 'custom-border-style'"
    elevation="0"
    :ripple="false"
    @click="selected = !selected"
  >
    <v-card-title class="m-1 justify-center p-1 text-12 font-normal">
      <div class="mx-0 px-0">
        <span>بیمه تجهیزات دیجیتال</span>
        <span> - </span>
        <span>بیمه پارسیان</span>
      </div>
    </v-card-title>
    <v-card-text class="justify-space-between mt-2 flex items-end p-2">
      <div>
        <span class="flex items-end">
          <p
            :class="
              offerPrice
                ? 'dark-gray-text text-14'
                : 'black-text text-18 font-bold'
            "
            :style="
              offerPrice
                ? 'text-decoration: leading-through'
                : 'text-decoration: none'
            "
            >{{ new Intl.NumberFormat().format(price) || "-" }}
          </p>
          <p v-if="!offerPrice" class="mr-1 text-8">تومان</p>
        </span>
        <span v-if="offerPrice" class="black-text flex items-end">
          <p class="text-18 font-extrabold">
            {{ new Intl.NumberFormat().format(offerPrice) || "-" }}
          </p>
          <p class="mr-1 text-8">تومان</p>
        </span>
      </div>
      <p class="gray-text text-9">بیشتر بدانید</p>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the width of the card(better to not to be lower than 180px)
       */
      width: {
        type: String,
        default: "",
      },

      /**
       *  the offered price of the card
       */
      offerPrice: {
        type: [String, null],
        default: null,
      },

      /**
       * the price of the card
       */
      price: {
        type: String,
        default: "1500000",
      },

      /**
       * the loading of the card
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },

    data() {
      return {
        selected: false,
      };
    },
  };
</script>

<style scoped lang="scss">
  .selected-bg {
    border: 1px solid var(--success);
    background-color: var(--extra-light-green);
  }
  .custom-border-style {
    border: 1px solid var(--tertiary);
  }
</style>

<style lang="scss">
  .custom-bg-style.v-card--link:before {
    background: none;
  }
</style>
