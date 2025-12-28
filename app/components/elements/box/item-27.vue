<template>
  <div
    class="background-text-box-27 flex flex-col items-center justify-center rounded-24 p-6 sm:p-10"
  >
    <p class="mb-4 text-center text-white">{{ title }}</p>

    <base-btn
      variant="solo"
      height="48px"
      :to="to"
      class="primary-outlined-btn rounded-16 bg-white text-14 text-primary sm:text-16"
      :class="[flesh && 'flesh-btn']"
    >
      {{ btnText }}
    </base-btn>
  </div>
</template>

<script setup>
  defineProps({
    /**
     * title of box
     */
    title: {
      type: String,
      default: null,
    },

    /**
     * text of button
     */
    btnText: {
      type: String,
      default: "",
    },

    /**
     * set radius for button
     */
    // btnRounded: {
    //   type: Number,
    //   default: 0,
    // },

    /**
     * flesh for arrow to btn
     */
    flesh: {
      type: Boolean,
      default: true,
    },

    /**
     * address btn click
     */
    to: {
      type: String,
      default: "",
    },
  });
</script>

<style scoped lang="scss">
  .background-text-box-27 {
    background: linear-gradient(88.41deg, #6258cb 1.45%, #498aea 98.82%);

    .flesh-btn {
      position: relative;
      &::after {
        content: "";
        background: url("/img/flesh-blue-box.svg") !important;
        width: 240px;
        height: 140px;
        position: absolute;
        top: -180%;
        right: 100%;
        // transform: rotate(-160deg);
      }
    }
  }
</style>
