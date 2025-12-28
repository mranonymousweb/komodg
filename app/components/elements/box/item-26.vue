<template>
  <div
    class="box-item-26 flex cursor-pointer items-center justify-start gap-3 rounded-12 px-4 py-3"
    :class="(isSelected && 'primary-bg') || bgColor"
  >
    <div>
      <base-img :src="img" :width="20" :class="isSelected && 'white-image'" />
    </div>
    <div>
      <span class="text-14 font-light" :class="isSelected && 'white-text'">
        {{ title }}
      </span>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * this is icon of item option
       */
      img: {
        type: String,
        required: true,
      },

      /**
       * option name of navbor items
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * background color of box
       */
      bgColor: {
        type: String,
        default: "bg-transparent",
      },

      /**
       * set is selected to active mode
       */
      isSelected: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style scoped lang="scss">
  .white-image {
    filter: invert(1) brightness(2) !important;
  }
  .box-item-26 {
    transition: all 0.2s !important;
  }
  .box-item-26:active {
    transform: scale(0.9);
  }
</style>
