<template>
  <base-row
    no-gutters
    align="center"
    class="flex-center my-5 flex justify-center"
    :class="colorText"
  >
    <base-col cols="12">
      <base-row no-gutters class="items-center">
        <base-col sm="5" cols="4">
          <div class="left-divider md:ml-n7" />
        </base-col>
        <base-col sm="2" cols="4" class="flex justify-center">
          <base-img
            class="ml-16 mr-16"
            :class="classAvatar"
            :width="width"
            :src="avatar"
          />
        </base-col>
        <base-col sm="5" cols="4">
          <div class="right-divider md:mr-n7" />
        </base-col>
      </base-row>
    </base-col>
    <base-col cols="12" class="my-2 flex justify-center">
      <span class="font-weight-bold" :class="classLabel">
        {{ label }}
      </span>
    </base-col>
    <base-col cols="12">
      <h2 class="text-bold-lg flex justify-center" :class="classTitle">
        {{ title }}
      </h2>
    </base-col>
  </base-row>
</template>

<script>
  export default {
    props: {
      /**
       * The first text of the second line comes before the name
       */
      label: {
        type: String,
        default: "پروفسور محمد فرامرزی",
      },

      /**
       * the width of the image
       */
      width: {
        type: String,
        default: "100%",
      },

      /**
       * style class for avatar
       */
      classAvatar: {
        type: String,
        default: "border-style",
      },

      /**
       * The first text is the site name
       */
      title: {
        type: String,
        default: "نوبت دهی اینترنتی",
      },

      /**
       *the  url of the avatar image
       */
      avatar: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * text color of the  card
       */
      colorText: {
        type: String,
        default: "text-primary",
      },

      /** style class for label */
      classLabel: {
        type: String,
        default: "xs-text",
      },

      /** style class for title*/
      classTitle: {
        type: String,
        default: "text-24",
      },
    },
  };
</script>

<style scoped lang="scss">
  .border-style {
    border: 5px solid var(--primary);
    border-radius: 45px;
  }
  .left-divider {
    width: "100%";
    height: 1px;
    background: linear-gradient(to left, var(--light-gray), var(--primary));
  }
  .right-divider {
    width: "100%";
    height: 1px;
    background: linear-gradient(to right, var(--light-gray), var(--primary));
  }
</style>
