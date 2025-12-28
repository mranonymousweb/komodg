<template>
  <v-hover v-slot="{ hover }" open-delay="200">
    <v-card class="cursor-pointer rounded-12" :elevation="hover ? 4 : 0">
      <v-card-text class="px-6">
        <base-img
          :src="
            !hover //*if for which one is Disable/
              ? '/svg/quotesDisabled.svg'
              : '/svg/quote.svg'
          "
          width="36px"
          :aspect-ratio="1 / 1"
        />
        <v-rating
          :model-value="rate"
          background-color="#FFC700"
          color="#FFC700"
          class="mx-n2 custom-rating mt-4"
        />
        <p class="mt-2 pb-6 text-justify text-12">
          {{ desc }}
        </p>
        <div
          :class="
            item == 1 //*if for witch one is red witch one dark /
              ? 'extend-width leading-progress-empty-dark'
              : 'extend-width leading-progress-empty-light'
          "
        >
          <div
            :class="
              item == 1
                ? 'leading-progress-full-dark'
                : 'leading-progress-full-light'
            "
          />
        </div>
        <div class="flex pt-4">
          <v-avatar>
            <base-img :src="image" alt="John" />
          </v-avatar>
          <div class="px-3 pb-4">
            <p class="text-20 font-bold">{{ name }}</p>
            <p class="pt-2 text-12 text-primary"> {{ position }}</p>
          </div>
        </div>
      </v-card-text>
    </v-card>
  </v-hover>
</template>

<script>
  export default {
    props: {
      /**
       * description
       */
      desc: {
        type: String,
        default:
          "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در  ستون و سطرآنچنان که لازم است، و برای شرایط ف",
      },

      /**
       * name of person
       */
      name: {
        type: String,
        default: "سارا موسوی",
      },

      /**
       * witch position in company
       */
      position: {
        type: String,
        default: "مدیر شرکت پاسارگاد پارس ",
      },

      /**
       * rate of person
       */
      rate: {
        type: Number,
        default: 4,
      },

      /**
       * url of person image
       */
      image: {
        type: String,
        default: "https://cdn.vuetifyjs.com/images/john.jpg",
      },
    },
  };
</script>

<style lang="scss">
  .custom-rating.v-rating .nuxt-icon {
    padding: 2px !important;
  }
</style>

<style lang="scss" scoped>
  .line {
    width: 100%;
    height: 2px;
    &-progress {
      &-empty {
        &-dark {
          @extend .line;
          background-color: var(--dark-gray);
          opacity: 0.3;
        }
        &-light {
          @extend .line;
          background-color: #ffe6e7;
          // opacity: 0.3;
        }
      }
      &-full {
        height: 2px;
        width: 17%;
        z-index: 5;
        &-dark {
          @extend .line-progress-full;
          background-color: black;
        }
        &-light {
          @extend .line-progress-full;

          background-color: var(--primary);
        }
      }
    }
  }
</style>
