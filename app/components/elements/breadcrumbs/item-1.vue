<template>
  <v-card elevation="0" class="rounded-0">
    <base-img
      :src="backgroundImage"
      :lazy-src="backgroundImage"
      :height="$display.smAndDown ? '80px' : '160px'"
    >
      <template #placeholder>
        <base-row class="fill-height m-0 items-center justify-center">
          <v-progress-circular indeterminate color="grey lighten-5" />
        </base-row>
      </template>
      <v-card-text>
        <v-overlay absolute opacity="0.7">
          <v-skeleton-loader
            v-if="isLoading"
            type="text"
            class="mx-auto my-7"
            width="100px"
          />

          <div v-else class="py-8 text-center">
            <span
              class="white-text"
              :class="$display.smAndDown ? '' : 'header-300'"
              >{{ title }}
            </span>
            <div
              class="my-1 flex flex-wrap items-center"
              :class="center ? 'justify-center' : ''"
            >
              <div v-for="(route, i) in routes" :key="i" class="my-auto flex">
                <base-btn
                  small
                  :color="dark ? 'white' : ''"
                  plain
                  text
                  :to="route.url"
                  exact
                >
                  <div class="caption-regular"
                    >{{
                      $display.mdAndDown
                        ? route?.title?.slice(0, 8) + "..."
                        : route?.title
                    }}
                  </div>
                </base-btn>
                <div v-if="i < routes.length - 1" class="white-text my-auto">
                  <nuxt-icon :dark="dark" small class="p-0">
                    mdi-chevron-left
                  </nuxt-icon>
                </div>
              </div>
            </div>
          </div>
        </v-overlay>
      </v-card-text>
    </base-img>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * the title of the element
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * the skelete loading condition
       */
      isLoading: {
        type: Boolean,
        default: false,
      },

      /**
       * url or local address
       */
      backgroundImage: {
        type: String,
        default: "/img/default.jpg",
      },

      /**
       * routes should have object in each indices and each object should have "title" and "url"
       */
      routes: {
        type: Array,
        default: () => [],
      },
    },
  };
</script>

<style scoped lang="scss">
  .font-size-h3 {
    font-size: 30px;
    font-weight: 400;
  }
</style>
