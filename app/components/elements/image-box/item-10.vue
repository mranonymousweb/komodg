<template>
  <v-skeleton-loader
    v-if="loading"
    class="rounded-lg"
    width="100%"
    height="100%"
  />
  <v-card
    v-else
    elevation="0"
    class="border-card rounded-lg"
    width="100%"
    height="100%"
    min-height="262px"
  >
    <v-card-title class="mb-0 pb-0">
      <p :class="titleClass">{{ title }}</p>
    </v-card-title>
    <v-card-subtitle class="mt-0 py-0">
      <p :class="subtitleClass">{{ subtitle }}</p>
    </v-card-subtitle>
    <v-card-text>
      <base-row no-gutters class="items-center justify-center">
        <base-col
          v-for="(item, index) in !data ? 3 : data.slice(0, 5)"
          :key="index"
          cols="4"
        >
          <v-tooltip bottom>
            <template #activator="{ props }">
              <nuxt-link :to="`/products/${item.slug}`">
                <base-img
                  :width="data ? '100%' : '142px'"
                  height="100%"
                  contain
                  :src="item?.image"
                  class="cursor-pointer p-0"
                  v-bind="props"
                >
                  <div
                    v-if="index != data?.length && index != 0 && index != 3"
                    class="vertical-line"
                  />
                  <div
                    v-if="index != data?.length && index <= 2"
                    class="horizontal-line"
                  />
                </base-img>
              </nuxt-link>
            </template>
            <span>{{ item.name }}</span>
          </v-tooltip>
        </base-col>
      </base-row>
    </v-card-text>
  </v-card>
</template>

<script>
  export default {
    props: {
      /**
       * title will be appear under card
       */
      title: {
        type: String,
        default: "لپتاپ",
      },

      /**
       * subtitle will be appear under card
       */
      subtitle: {
        type: String,
        default: "بر اساس بازدید های شما",
      },

      /**
       * items of the card
       */
      data: {
        type: Array,
        default: () => [],
      },

      /**
       * subtitleClass class for subtitle
       */
      subtitleClass: {
        type: String,
        default: "text-12 gay-text",
      },

      /**
       * titleClass class for title
       */
      titleClass: {
        type: String,
        default: "text-12 font-bold",
      },

      /**
       * skeleton loader card
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>

<style scoped lang="scss">
  .border-card {
    border: 1px solid var(--gray);
  }
  .horizontal-line {
    position: absolute;
    width: 100%;
    height: 1px;
    background-color: #ddd;
    top: 99%;
    left: 0;
    right: 0;

    margin: 0 auto;
    z-index: 100;
  }

  .vertical-line {
    position: absolute;
    width: 1px;
    height: 100%;
    background-color: #ddd;
    left: 99%;
    top: 0;

    bottom: 0;
    margin: auto 0;
    z-index: 100;
  }
</style>
