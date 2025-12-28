<template>
  <v-card
    class="mt-2 cursor-pointer overflow-hidden rounded-16"
    :style="{ width }"
    elevation="0"
    @click="$router.push(`/blog/${categorySlug}/${blogSlug}`)"
  >
    <v-card-text class="p-0">
      <span>
        <base-img
          cover
          :src="image"
          width="100%"
          height="150px"
          max-height="150px"
        />
      </span>
      <div class="flex flex-col p-3">
        <div class="flex items-center">
          <span
            v-for="(item, index) in categories"
            :key="index"
            class="mb-1 text-14"
          >
            <span class="medium-gray-text">{{
              index === 0 ? item?.title : "- " + item?.title
            }}</span>
          </span>
        </div>
        <h2 class="black-text one-leading-text my-2 text-16">{{ title }}</h2>
        <div class="two-leading-text text-11" v-html="desc" />
        <base-divider class="my-2" />
        <span class="justify-space-between flex items-center">
          <span
            v-moment-format="' D jMMMM jYYYY'"
            class="medium-gray-text text-11"
          >
            {{ date }}
          </span>
          <base-btn
            text
            small
            class="black-text font-weight-bold button p-0 text-11"
            @click="$router.push(`/blog/${categorySlug}/${blogSlug}`)"
          >
            ادامه مطلب
          </base-btn>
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
        required: true,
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
        required: true,
      },

      /**
       * the categories included in the article
       */
      categories: {
        type: Array,
        default: () => [],
      },

      /**
       * the description of the card
       */
      desc: {
        type: String,
        required: true,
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
    },

    data() {
      return {
        categorySlug: this.categories[0]?.slug,
      };
    },
  };
</script>
