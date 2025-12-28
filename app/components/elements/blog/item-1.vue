<template>
  <v-card
    v-if="loading"
    class="gray-custom-border mt-2 overflow-hidden rounded-16"
    :width="width"
    elevation="0"
  >
    <v-card-text class="p-0">
      <v-skeleton-loader />
      <v-skeleton-loader type="table-heading , actions" />
    </v-card-text>
  </v-card>
  <v-card
    v-else
    class="gray-custom-border mt-2 cursor-pointer rounded-16"
    :width="width"
    elevation="0"
    :to="`blog/${categories[0].title}/${blogSlug}`"
  >
    <v-card-text class="overflow-hidden p-0">
      <span>
        <base-img
          cover
          :src="image"
          width="100%"
          height="180px"
          max-height="180px"
        />
      </span>
      <div class="flex flex-col p-3">
        <div class="flex items-center">
          <span v-for="(item, index) in categories" :key="index" class="mb-1">
            <p class="black-text pl-1 text-11">{{
              index === 0 ? item?.title : "- " + item?.title
            }}</p>
          </span>
        </div>
        <h2 class="black-text one-leading-text text-14">{{ title }}</h2>
        <base-divider class="mb-2 mt-5" />
        <span class="flex items-center justify-start">
          <p class="medium-gray-text text-11">
            {{ date }}
          </p>
        </span>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the url of the img
       */
      image: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * the width of the card
       */
      width: {
        type: String,
        default: "",
      },

      /**
       * the title of the card
       */
      title: {
        type: String,
        default: "لبتاب لنووو",
      },

      /**
       * the categories included in the article
       */
      categories: {
        type: Array,
        default: () => ["تکنولوژی"],
      },

      /**
       * the released date
       */
      date: {
        type: String,
        default: "",
      },

      /**
       * the slug of the blog
       */
      blogSlug: {
        type: String,
        required: true,
      },

      /**
       * the loading of the card
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style scoped lang="scss">
  .gray-custom-border {
    border: 2px solid var(--tertiary);
  }
</style>
