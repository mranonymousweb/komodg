<template>
  <a :href="link" target="_blank">
    <div
      class="image-box-item-20 group relative flex items-center justify-center"
    >
      <div class="relative overflow-hidden rounded-16 bg-white p-3 sm:p-5">
        <div class="relative flex items-center justify-center">
          <base-img
            :src="img"
            :aspect-ratio="1 / 1"
            width="22px"
            class="with-transition relative z-3 opacity-100 group-hover:scale-150 group-hover:opacity-0"
          />
          <base-img
            :src="hoverImg"
            :aspect-ratio="1 / 1"
            width="22px"
            class="with-transition !absolute relative left-1/2 top-1/2 z-3 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:scale-150 group-hover:opacity-100"
          />
        </div>
        <!-- <div v-else class="relative z-3 with-transition flex">
          <component
            :is="img"
            class="telegram-icon with-transition"
            :class="[$display.mdAndUp && 'telegram-icon-hover']"
          />
        </div> -->
        <div
          class="box absolute z-2 rounded-16"
          :class="[$display.mdAndUp && 'box-hover']"
        />
      </div>
      <div
        class="details opacity with-transition absolute text-12 font-extrabold text-primary"
        :class="[$display.mdAndUp && 'details-hover']"
      >
        {{ title }}
      </div>
    </div>
  </a>
</template>

<script>
  export default {
    props: {
      /**
       * icon address
       */
      img: {
        type: String,
        default: "",
      },

      /**
       * hover icon address
       */
      hoverImg: {
        type: String,
        default: "",
      },

      /**
       * link address
       */
      link: {
        type: String,
        default: "",
      },

      /**
       *
       */
      title: {
        type: String,
        default: null,
      },
    },
  };
</script>

<style lang="scss" scoped>
  .image-box-item-20 {
    $this: &;

    .base-img {
      z-index: 3 !important;
    }

    .box {
      width: 100%;
      height: 100%;
      @apply bg-primary;
      transition: all 0.5s !important;
      transform-origin: center;
      transform: scale(0);
      top: 0;
      right: 0;
    }

    .details {
      top: -35%;
      transform: scale(0.5);
      letter-spacing: 0.2em;
      opacity: 0;
    }

    .telegram-icon {
      @apply fill-primary;
    }
    &:hover {
      .box-hover {
        transform: scale(1);
      }

      .details-hover {
        opacity: 1;
        transform: scale(1);
      }

      .telegram-icon-hover {
        @apply fill-white;
      }
    }
  }
</style>
