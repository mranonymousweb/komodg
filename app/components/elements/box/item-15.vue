<template>
  <div
    class="box-item-15 relative z-2 flex flex-col items-center justify-center overflow-hidden rounded-16 py-6"
  >
    <base-img :src="icon" :aspect-ratio="1 / 1" :width="width" />
    <div v-if="title" class="mt-5 text-center">
      <span class="text-14 font-normal leading-20 text-dark-gray sm:text-20">
        {{ title }}
      </span>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * title for img in above the img
       */
      title: {
        type: String,
        default: null,
      },

      /**
       * img address
       */
      icon: {
        type: String,
        required: true,
      },

      /**
       * width for size of image
       */
      width: {
        type: String,
        default: "300px",
      },
    },
  };
</script>

<style lang="scss" scoped>
  .box-item-15 {
    content: "";
    background: linear-gradient(
      220.71deg,
      rgba(241, 245, 252, 0.7) 3.4%,
      rgba(241, 245, 252, 0.4) 97.75%
    );
    @apply glass border-transparent outline-none;
    box-shadow: 0px 20px 40px 0px #0000001a;
  }
</style>
