<template>
  <div class="title-box-item-8">
    <div class="text-16 text-dark-gray" :class="boxStyle">
      <div :class="titleStyle">{{ title }}</div>
      <div class="font-normal" :class="subTitleStyle">{{ detail }}</div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * title of the detail , description of detail
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * detail of the personal information
       */
      detail: {
        type: String,
        required: true,
      },

      /**
       * content of elements
       */
      boxStyle: {
        type: String,
        default: "",
      },

      /**
       * set style for title
       */
      titleStyle: {
        type: String,
        default: "font-extrabold mb-4",
      },

      /**
       * set style for subtitle
       */
      subTitleStyle: {
        type: String,
        default: "",
      },
    },
  };
</script>
