<template>
  <span>
    <home-drawer
      v-if="drawer"
      v-model="drawer"
      :items="navItems"
      class="z-20 flex items-center justify-start"
    />
    <nav class="sticky-header white z-30">
      <div v-if="!$display.xs" class="flex items-center justify-center">
        <div
          v-for="(item, i) in navItems"
          :key="i"
          class="my-4 cursor-pointer"
          @click="$router.push(item?.url)"
        >
          <v-skeleton-loader v-if="menuLoading" type="text" />
          <p
            v-else
            class="medium-gray-text mx-4 text-16"
            :class="{ 'black-text font-semibold': $route.path == item?.url }"
          >
            {{ item?.title }}
          </p>
        </div>
      </div>
      <span v-else class="mr-1">
        <base-btn icon @click="$emit('showDrawer')">
          <nuxt-icon color="var(--light-gray)" large>mdi-menu</nuxt-icon>
        </base-btn>
      </span>
    </nav>
    <base-divider />
    <base-img :src="image" width="100%" height="300px">
      <v-overlay absolute color="black">
        <div class="expand flex-center flex">
          <slot>
            {{ title }}
          </slot>
        </div>
      </v-overlay>
    </base-img>
  </span>
</template>

<script>
  export default {
    props: {
      /**
       * the url of the image
       */
      image: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * the title on the image
       */
      title: {
        type: String,
        required: true,
      },

      navItems: {
        type: Array,
        required: true,
      },

      menuLoading: {
        type: Boolean,
        default: false,
      },
    },

    emits: ["showDrawer"],

    data() {
      return {
        drawer: false,
      };
    },
  };
</script>

<style scoped lang="scss">
  .sticky-header {
    position: sticky;
    top: 0;
    left: 0;
    right: 0;
    border-bottom: 2px solid var(--gray) !important;
  }
</style>
