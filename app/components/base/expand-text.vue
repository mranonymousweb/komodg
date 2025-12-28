<template>
  <span :style="{ '--overlay-color': overlayColor }">
    <div class="desc text-justify" :class="{ 'limited-height': !show }">
      <div v-html="desc" />
    </div>
    <base-btn
      v-if="isTextTooLong"
      text
      small
      class="mx-auto mt-2 block text-center"
      @click="show = !show"
    >
      {{ show ? "مشاهده کمتر" : "مشاهده بیشتر" }}
      <nuxt-icon small class="ml-1">
        {{ show ? "mdi-chevron-up" : "mdi-chevron-down" }}
      </nuxt-icon>
    </base-btn>
  </span>
</template>

<script>
  export default {
    props: {
      /**
       * description of text
       */
      desc: {
        type: String,
        required: true,
      },

      overlayColor: {
        type: String,
        default: "white",
      },
    },

    data() {
      return {
        show: false,
        isTextTooLong: false,
      };
    },

    mounted() {
      const descElement = this.$el.querySelector(".desc");
      this.isTextTooLong = descElement.scrollHeight > 70;
    },
  };
</script>

<style lang="scss" scoped>
  .limited-height {
    max-height: 70px;
    transition: var(--btn-transition);
    position: relative;

    &::after {
      content: "";
      background-image: linear-gradient(
        to top,
        var(--overlay-color, white),
        transparent
      );
      height: 30px;

      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
    }
  }

  .desc {
    transition: var(--btn-transition);
    overflow: hidden;
  }
</style>
