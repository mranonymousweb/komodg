<template>
  <v-card class="custom-shadow" width="100%">
    <v-card-text class="text-center">
      <base-img
        :src="url"
        contain
        class="mx-auto"
        width="100%"
        max-width="300px"
        :aspect-ratio="1 / 1"
      />
      <h5 class="black-text mt-4 text-14">
        {{ fullName }}
      </h5>

      <span class="gray-text my-2 text-12">
        {{ roleName }}
      </span>
      <div class="black-text text-10 leading-18" v-html="desc" />

      <div class="height-social-container flex justify-center">
        <base-btn v-if="instagram" icon :href="instagram" target="_blank">
          <nuxt-icon
            size="20"
            :loading="loading"
            color="black"
            class="m-2 mb-0 cursor-pointer"
          >
            mdi-instagram
          </nuxt-icon>
        </base-btn>
        <base-btn v-if="linkedin" icon :href="linkedin" target="_blank">
          <nuxt-icon
            size="20"
            :loading="loading"
            color="black"
            class="m-2 mb-0 cursor-pointer"
          >
            mdi-linkedin
          </nuxt-icon>
        </base-btn>
        <base-btn v-if="whatsapp" icon :href="whatsapp" target="_blank">
          <nuxt-icon
            size="20"
            :loading="loading"
            color="black"
            class="m-2 mb-0 cursor-pointer"
          >
            mdi-whatsapp
          </nuxt-icon>
        </base-btn>
        <base-btn v-if="telegram" icon :href="telegram" target="_blank">
          <nuxt-icon
            size="20"
            :loading="loading"
            color="black"
            class="m-2 mb-0 cursor-pointer"
          >
            mdi-navigation-variant
          </nuxt-icon>
        </base-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       *the fullName of the item
       */
      fullName: {
        type: String,
        default: "",
      },

      /**
       * the desc of the item
       */
      desc: {
        type: String,
        default: "",
      },

      /**
       * the roleName of the item
       */
      roleName: {
        type: String,
        default: "",
      },

      /**
       *  the url of the  image

       */
      url: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       *  the instagram link 

       */
      instagram: {
        type: String,
        default: "",
      },

      /**
       *  the linkedin link 

       */
      linkedin: {
        type: String,
        default: "",
      },

      /**
       *  the whatsapp link 

       */
      whatsapp: {
        type: String,
        default: "",
      },

      /**
       *  the telegram link 

       */
      telegram: {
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
  .height-social-container {
    height: 36px;
  }
</style>
