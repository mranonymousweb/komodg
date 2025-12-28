<template>
  <v-card class="rounded-16" width="100%" outlined>
    <v-card-text>
      <base-row
        v-if="loading"
        no-gutters
        class="justify-space-evenly items-center"
      >
        <base-col cols="3">
          <v-skeleton-loader class="skeleton-loader mx-auto" />
        </base-col>
        <base-col cols="9" class="pr-2">
          <v-skeleton-loader type="text" />
        </base-col>
      </base-row>
      <base-row v-else no-gutters class="justify-space-evenly items-center">
        <base-col cols="3">
          <base-img
            width="100%"
            :aspect-ratio="1 / 1"
            :src="image"
            class="rounded-lg"
          />
        </base-col>
        <base-col cols="9" class="pr-2">
          <p class="black-text text-14">
            {{ title }}
          </p>
        </base-col>
      </base-row>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the url of the image element
       */
      image: {
        type: String,
        default: "",
      },

      /**
       * the title of the element
       */
      title: {
        type: String,
        default: "",
      },

      /**
       * the skelete loader element
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style scoped lang="scss">
  .skeleton-loader {
    width: 100%;
    aspect-ratio: 1/1;
    min-height: 50px;
  }
</style>
