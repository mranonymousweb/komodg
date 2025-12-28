<template>
  <v-skeleton-loader
    v-if="loading"
    class="rounded-xl"
    width="100%"
    height="50%"
  />
  <v-card v-else class="gradient-border primary-shadow p-0" width="100%">
    <v-card-text class="white relative z-5 p-0">
      <base-row no-gutters class="p-1">
        <base-col cols="8" class="flex flex-col justify-center p-2 sm:p-4">
          <h4 :class="classLabel" class="gray-text font-weight-bold mb-1">
            {{ label }}
          </h4>
          <h3
            :class="classTitle"
            class="black-text class-title font-weight-bold mt-2"
          >
            {{ title }}
          </h3>
        </base-col>
        <base-col cols="4" class="flex items-center justify-end">
          <div :class="imageStyle">
            <nuxt-icon
              v-if="stepImage?.includes('mdi')"
              size="70"
              dark
              color="white"
            >
              {{ stepImage }}
            </nuxt-icon>

            <base-img
              v-else
              :src="stepImage"
              contain
              :width="width"
              :height="height"
            />
          </div>
        </base-col>
      </base-row>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the width of the image
       */
      width: {
        type: String,
        default: "50%",
      },

      /**
       * the height of the image
       */
      height: {
        type: String,
        default: "50%",
      },

      /**
       * the url of the image card
       */
      stepImage: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * the style class for image
       */
      imageStyle: {
        type: String,
        default: "image-style",
      },

      /**
       * skeleton loader
       */
      loading: {
        type: Boolean,
        default: false,
      },

      /**
       *the  label on card
       */
      label: {
        type: String,
        default: "صفحه پزشک در",
      },

      /**
       * the title of the card
       */
      title: {
        type: String,
        default: "دانشگاه علوم پزشکی شیراز",
      },

      /**
       * style class for title card
       */
      classTitle: {
        type: String,
        default: "class-title",
      },

      /**
       * style class for label card
       */
      classLabel: {
        type: String,
        default: "class-label",
      },
    },
  };
</script>

<style scoped lang="scss">
  .class-label {
    font-size: 18px;
  }
  .class-title {
    font-size: 18px;
    font-weight: 900;
  }

  .gradient-border {
    position: relative;
    border: 1px solid transparent;
    border-radius: 35px;
  }

  .gradient-border::before {
    content: "";
    position: absolute;
    top: -1px;
    bottom: -1px;
    right: 0;
    left: -1px;
    z-index: 1;
    border-radius: inherit;
    background-image: linear-gradient(
      to right,
      var(--tertiary),
      transparent 80%
    );
  }
  .image-style {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 80px;
    width: 80px;
    border-radius: 35px;
    box-shadow: 0 0 30px 4px rgba(0, 174, 255, 0.637);
    background-image: linear-gradient(
      to bottom,
      var(--tertiary),
      var(--primary)
    ) !important;
  }

  @media (max-width: 1024px) {
    .class-title {
      font-size: 17px;
      font-weight: 700;
    }
  }
  @media (max-width: 768px) {
    .class-title {
      font-size: 14px;
      font-weight: 700;
    }
  }
  @media (max-width: 375px) {
    .class-title {
      font-size: 13px;
      font-weight: 700;
    }
  }
</style>
