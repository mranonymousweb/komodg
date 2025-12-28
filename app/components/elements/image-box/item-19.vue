<template>
  <base-skeleton
    v-if="loading"
    width="100%"
    height="400px"
    class="mb-3 !rounded-16"
  />
  <div v-else class="image-box-item-19 overflow-hidden rounded-24">
    <base-img
      :src="img || 'img/default.jpg'"
      width="100%"
      :maxWidth="imgMaxWidth"
      :aspect-ratio="imgAspectRatio"
      :cover="!img"
    />
    <div class="relative">
      <div
        class="icon with-transition absolute z-2 flex items-center justify-center rounded-full bg-white p-2"
        :class="$display.mdAndUp && 'icon-hover'"
      >
        <nuxt-icon
          :name="$display.mdAndUp ? 'mdi:chevron-left' : 'mdi:linkedin'"
          class="with-transition"
          :class="[
            $display.smAndDown && 'text-primary',
            $display.mdAndUp && 'chevron-left-opacity',
          ]"
        />
        <nuxt-icon
          v-if="$display.mdAndUp"
          name="mdi:linkedin"
          class="linkedin-opacity with-transition absolute z-2 text-primary"
        />
      </div>
      <elements-text-box-item-5
        :title="title"
        :subTitle="subTitle"
        isNoGutters
        :titleClass="[
          'text-14',
          'sm:text-17',
          'relative',
          'z-2',
          'with-transition',
          $display.mdAndUp && 'text-hover',
        ]"
        :subTitleClass="[
          'text-12',
          'sm:text-13',
          'font-normal',
          'relative',
          'z-2',
          'with-transition',
          $display.mdAndUp && 'text-hover',
        ]"
        class="bg-white px-7 py-4"
      />
      <div
        class="skewed-box with-transition"
        :class="[$display.mdAndUp && 'skewed-box-hover']"
      />
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * this is the image address
       */
      img: {
        type: String,
        required: true,
      },

      /**
       * this is the title
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * this is the subTitle
       */
      subTitle: {
        type: String,
        default: null,
      },

      /**
       *
       */
      imgMaxWidth: {
        type: String,
        default: "",
      },

      /**
       *
       */
      imgAspectRatio: {
        type: [String, Number],
        default: "",
      },

      /**
       * loading
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style lang="scss">
  .image-box-item-19 {
    box-shadow: 0px 6.92px 8.66px 0px #0000001a;

    &:hover {
      .skewed-box-hover {
        opacity: 1;
        bottom: 0;
      }

      .text-hover {
        transform: translateY(-80%);
        color: white !important;
      }

      .chevron-left-opacity {
        opacity: 0;
      }
      .linkedin-opacity {
        opacity: 1;
      }

      .icon-hover {
        top: -35%;
      }
    }

    .linkedin-opacity {
      opacity: 0;
    }

    .icon {
      top: -26%;
      left: 7%;
      box-shadow: 0px 6.91px 8.64px 0px #0000001a;
    }

    .skewed-box {
      position: absolute;
      right: 0;
      bottom: -20%;
      width: 100%;
      height: 120px;
      opacity: 0;
      @apply bg-primary;
      clip-path: polygon(0% 31%, 100% 0, 100% 100%, 0 100%);
    }
  }
</style>
