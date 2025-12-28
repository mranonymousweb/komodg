<template>
  <base-row no-gutters>
    <base-col cols="12" class="py-0">
      <div class="text-center">
        <b class="leading-48 text-16 font-extrabold sm:text-32">
          {{ title }}
        </b>
      </div>
    </base-col>
    <base-col cols="12" class="px-4 pb-0 pt-3 sm:px-3 sm:py-3 sm:pt-12">
      <div class="categories flex justify-center">
        <base-row class="w-full">
          <base-col v-for="(item, index) in items" :key="index" cols="12">
            <base-collapse-card
              color="transparent"
              colorBtn="transparent"
              :dark="false"
              contentClass="px-3"
              class="border-card mx-sm-2 mb-2 rounded-16 bg-white"
            >
              <template #title>
                <span
                  class="text-sm-16 line-clamp-1 text-14 font-normal text-dark-gray"
                >
                  {{ item?.question || item.title }}
                </span>
              </template>
              <div :key="index" class="no-decoration text-dark-gray">
                <span
                  class="align-center expand-width flex cursor-pointer pb-2"
                >
                  <p class="text-sm-14 line-32 py-1 text-12 font-normal">
                    {{ item?.response || item?.desc }}</p
                  >
                </span>
              </div>
            </base-collapse-card>
          </base-col>
        </base-row>
      </div>
    </base-col>
  </base-row>
</template>

<script>
  export default {
    props: {
      /**
       * items for element
       */
      items: {
        type: Array,
        default: () => [],
      },

      /**
       * rounded for item
       */
      // borderRadius: {
      //   type: String,
      //   default: "custom-rounded-sm",
      // },

      /**
       * this is the title
       */
      title: {
        type: String,
        default: "سوالات متداول",
      },
    },

    data() {
      return {
        activePanel: null,
      };
    },
  };
</script>

<style scoped lang="scss">
  .faq .rounded-panel {
    border-radius: 16px;
  }

  .shadow {
    box-shadow: 0 0 20px 8px rgba(197, 197, 197, 0.2) !important;
  }

  .content-container {
    max-height: 100px;

    overflow-y: auto;
  }
</style>
