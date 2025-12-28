<template>
  <router-link :to="link" class="flex-1">
    <base-img
      :src="image"
      :width="width"
      :aspect-ratio="aspect"
      class="flex cursor-pointer items-end justify-end rounded-9 p-8"
    >
      <div>
        <base-btn
          :color="btnColor"
          elevation="0"
          :width="btnWidth"
          class="btn-style"
        >
          <span class="text-13 font-extrabold"> {{ btnTitle }}</span>
        </base-btn>
      </div>
    </base-img>
  </router-link>
</template>

<script>
  export default {
    props: {
      /**
       * the background image of the card
       */
      image: {
        type: String,
        required: true,
      },

      /**
       * the width of the card
       */
      width: {
        type: String,
        default: "",
      },

      /**
       * the link of the card when clicked
       */
      link: {
        type: String,
        default: "/",
      },

      /**
       * the aspect  of the iamge
       */
      aspect: {
        type: [Number, undefined],
        default: undefined,
      },

      /** the color of the button*/
      btnColor: {
        type: String,
        default: "#393939",
      },

      /**
       *  the width of the button
       */
      btnWidth: {
        type: String,
        default: "185px",
      },

      /** title of the button */
      btnTitle: {
        type: String,
        default: "مشاهده محصولات",
      },
    },

    data() {
      return {};
    },
  };
</script>

<style scoped lang="scss">
  .btn-style {
    border-radius: 25px 25px 0 25px;
  }
  .custom-bg {
    height: 100%;
    width: 100%;
    background-image: var(--bg-image);
    background-repeat: no-repeat;
    background-size: cover;
  }
</style>
