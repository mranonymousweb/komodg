<template>
  <div
    class="content-box flex items-center"
    :class="[loading ? 'bg-white' : 'light-blue-bg']"
  >
    <base-row v-if="loading" class="w-full">
      <base-col
        :cols="horizontal ? 12 : 6"
        :order="inverted ? 2 : 1"
        class="flex items-center justify-center"
      >
        <base-skeleton width="200px" height="200px" class="!rounded-full" />
      </base-col>
      <base-col :cols="horizontal ? 12 : 6" :order="inverted ? 1 : 2">
        <base-skeleton width="200px" height="50px" class="mb-3 !rounded-12" />
        <base-skeleton width="100%" height="300px" class="mb-3 !rounded-12" />
      </base-col>
    </base-row>
    <base-row v-else class="w-full" no-gutter>
      <base-col
        :cols="horizontal ? 12 : 6"
        :order="inverted ? 2 : 1"
        class="align-content-center"
      >
        <div class="flex h-full w-full items-center justify-center">
          <base-img
            :src="img"
            :max-width="$display.xs ? imgWidth : '450px'"
            :max-height="$display.xs ? imgHeight : '100%'"
            :aspect-ratio="16 / 9"
          />
        </div>
      </base-col>
      <base-col :cols="horizontal ? 12 : 6" :order="inverted ? 1 : 2">
        <div class="flex h-full flex-col items-center justify-center px-9">
          <div class="mb-5 hidden sm:block md:mb-10">
            <b class="leading-48 text-32 font-extrabold text-dark-gray">{{
              title
            }}</b>
          </div>
          <div
            class="mb-5 text-center text-12 leading-24 text-dark-gray sm:mb-8 sm:text-justify sm:text-16"
            v-html="desc"
          />
          <base-btn
            class="softBlue-outlined-btn h-12 w-3/4 rounded-16 bg-primary text-justify text-12 font-bold leading-18 text-white sm:text-16 sm:leading-24"
            @click="$emit('onBtnClick')"
          >
            {{ btnText }}
          </base-btn>
        </div>
      </base-col>
    </base-row>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * title text
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * desc: paragraph, your text
       */
      desc: {
        type: String,
        required: true,
      },

      /**
       * text button
       */
      btnText: {
        type: String,
        default: "ثبت درخواست",
      },

      /**
       * img address
       */
      img: {
        type: String,
        required: true,
      },

      /**
       * reverse base-cols order
       */
      inverted: {
        type: Boolean,
        default: false,
      },

      /**
       * convert the elements to horizontal
       */
      horizontal: {
        type: Boolean,
        default: false,
      },

      /**
       * for skeleton loader show and hide
       */
      loading: {
        type: Boolean,
        required: true,
      },

      /**
       * height of element
       */
      sectionHeight: {
        type: String,
        default: "500px",
      },

      /**
       * height of picture in base-img
       */
      imgHeight: {
        type: String,
        default: "300px",
      },

      /**
       * width of picture in base-img
       */
      imgWidth: {
        type: String,
        default: "300px",
      },
    },

    emits: ["onBtnClick"],
  };
</script>

<style scoped lang="scss">
  .content-box {
    min-height: v-bind(sectionHeight);
  }
</style>
