<template>
  <v-card
    min-height="300px"
    width="100%"
    class="container rounded-31"
    elevation="0"
  >
    <v-card-text>
      <base-row class="mt-4">
        <base-col
          v-if="loading"
          offset-lg="5"
          offset-sm="4"
          cols="12"
          sm="4"
          lg="2"
          class="justify-space-around flex items-center justify-center"
        >
          <span v-for="(item, index) in 4" :key="index">
            <v-skeleton-loader type="avatar" x-small />
          </span>
        </base-col>
        <base-col
          v-else
          offset-lg="5"
          offset-sm="4"
          cols="12"
          sm="4"
          lg="2"
          class="justify-space-around flex items-center justify-center"
        >
          <span
            v-for="(item, index) in actions"
            :key="index"
            data-aos="fade-up"
            data-aos-duration="800"
            :data-aos-delay="200 * index"
          >
            <base-img :src="item.src" width="40px" :aspect-ratio="1 / 1" />
          </span>
        </base-col>
        <base-col cols="12" sm="4" lg="2" />
        <template v-if="loading">
          <base-col
            v-for="(data, i) in 3"
            :key="i"
            class="black-text flex-mblock my-4 flex flex-col items-center text-14 font-extrablack md:items-start"
            sm="4"
            cols="6"
            data-aos="fade-up"
            data-aos-duration="1000"
            :data-aos-delay="100 * i"
          >
            <v-skeleton-loader type="text" width="50%" />
            <base-row no-gutters>
              <base-col
                class="black-text flex-mblock flex flex-col items-center text-10 font-normal sm:text-12 md:items-start"
                md="12"
              >
                <v-skeleton-loader type="text" width="120" class="my-1" />
                <v-skeleton-loader type="text" width="120" class="my-1" />
                <v-skeleton-loader type="text" width="120" class="my-1" />
                <v-skeleton-loader type="text" width="120" class="my-1" />
              </base-col>
            </base-row>
          </base-col>
        </template>
        <template v-else
          ><base-col
            class="black-text flex-mblock my-4 flex flex-col items-center text-14 font-extrablack md:items-start"
            sm="4"
            cols="6"
            data-aos="fade-up"
            data-aos-duration="1000"
            :data-aos-delay="100 * i"
          >
            <p class="white-text text-12 font-extrablack leading-25">
              {{ title }}
            </p>
            <base-row no-gutters>
              <base-col
                class="black-text flex-mblock flex flex-col items-center text-10 font-normal sm:text-12 md:items-start"
                md="12"
              >
                <p
                  v-for="(item, index) in children"
                  :key="index"
                  class="hoverColor white-text flex cursor-pointer text-10 leading-25 leading-32"
                  @click="$router.push(item?.href)"
                >
                  {{ item?.title }}
                </p>
              </base-col>
            </base-row>
          </base-col>
        </template>
      </base-row>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * this is title
       */
      title: {
        type: String,
        default: "لینک‌ های مفید",
      },

      /**
       * items for footer
       */
      children: {
        type: Array,
        default: () => [],
      },

      /**
       * socials image  item for footer
       */
      actions: {
        type: Array,
        default: () => [],
      },

      /**
       * loading for skeleton-loader
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style scoped lang="scss">
  .container {
    background: radial-gradient(50% 50% at 50% 50%, #c13336 0%, #d51c20 100%);
  }
</style>
