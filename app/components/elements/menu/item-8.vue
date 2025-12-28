<template>
  <div
    class="menu-item-8 flex items-center justify-between border-4 border-white bg-primary px-10 py-5 text-16 font-semibold text-white"
  >
    <div>{{ title }}</div>
    <nuxt-link v-if="!noBack" to="/">
      <div class="flex items-center gap-2">
        <span>
          <base-img :src="img" width="18px" />
        </span>
        <span>
          {{ backText }}
        </span>
      </div>
    </nuxt-link>
  </div>
</template>

<script setup>
  defineProps({
    /**
     * title in the right of elements , name of option clicked
     */
    title: {
      type: String,
      required: true,
    },

    /**
     * text in left of the element to return to the option
     */
    backText: {
      type: String,
      default: "بازگشت به صفحه اصلی",
    },

    /**
     * logo for the backText in left , home logo
     */
    img: {
      type: String,
      default: "img/dashboard/home.svg",
    },

    /**
     * it is for don't show back
     */
    noBack: {
      type: Boolean,
      default: false,
    },
  });
</script>

<style scoped lang="scss">
  .white-image {
    filter: invert(1) brightness(2) !important;
  }

  .menu-item-8 {
    border-top-right-radius: 16px !important;
    border-top-left-radius: 16px !important;
  }
</style>
