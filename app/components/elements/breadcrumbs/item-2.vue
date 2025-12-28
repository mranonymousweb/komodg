<template>
  <div
    class="my-1 flex flex-wrap items-center"
    :class="isCenter ? 'justify-center' : ''"
  >
    <div v-for="(route, i) in routes" :key="i" class="my-auto flex">
      <base-btn small color="'white'" plain text :to="route?.url" exact>
        <div class="caption-regular">
          {{
            $display.mdAndDown
              ? route?.title?.slice(0, 8) + "..."
              : route?.title
          }}
        </div>
      </base-btn>
      <div v-if="i < routes.length - 1" class="white-text my-auto">
        <nuxt-icon :dark="isDark" small class="p-0">
          mdi-chevron-left
        </nuxt-icon>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * routes should have object in each indices and each object should have "title" and "ur
       */
      routes: {
        type: Array,
        required: true,
      },

      /**
       * is it dark or not
       */
      isDark: {
        type: Boolean,
        default: true,
      },

      /**
       * is it center or not
       */
      isCenter: {
        type: Boolean,
        default: true,
      },
    },
  };
</script>

<style scoped lang="scss">
  .base-btn--active::before {
    opacity: 0;
  }
</style>
