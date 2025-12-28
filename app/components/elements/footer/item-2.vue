<template>
  <div class="px-5 md:px-10">
    <base-row
      no-gutters
      class="justify-space-between relative z-0 items-center"
    >
      <base-col
        md="3"
        order-md="1"
        order="2"
        cols="12"
        class="expand relative z-2 p-0"
      >
        <base-row
          no-gutters
          class="justify-center px-5 py-5 md:justify-start md:py-0"
        >
          <base-col v-if="loading" md="10" sm="4" cols="8" class="my-2">
            <v-skeleton-loader width="100%" height="50px" />
          </base-col>
          <base-col v-else md="10" sm="4" cols="8" class="my-2">
            <base-img contain class="my-auto" data-aos="zoom-in" :src="url" />
          </base-col>
          <base-col md="12" sm="9" cols="12">
            <template v-if="loading">
              <v-skeleton-loader type="text" width="100%" />
              <v-skeleton-loader type="text" width="100%" />

              <v-skeleton-loader type="text" width="100%" />
            </template>

            <div
              v-else
              class="text-center text-12 leading-24 md:text-end"
              v-html="$store.state.settingData?.setting_footer_desc"
            />
            <base-row no-gutters class="my-5">
              <template v-if="loading">
                <base-col
                  v-for="(item, index) in 4"
                  :key="index"
                  sm="3"
                  class="flex justify-center md:justify-start"
                >
                  <v-skeleton-loader type="avatar" x-small />
                </base-col>
              </template>
              <template v-else
                ><base-col
                  v-for="(item, index) in actions"
                  :key="index"
                  sm="3"
                  class="flex justify-center md:justify-start"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  :data-aos-delay="100 * index"
                >
                  <div
                    data-aos="fade-zoom-in"
                    class="circle-action light-blue-bg flex cursor-pointer items-center justify-center p-1"
                  >
                    <base-img :src="item.src" class="" contain />
                  </div>
                </base-col>
              </template>
            </base-row>
          </base-col>
        </base-row>
      </base-col>
      <base-col md="8" order-md="2" order="1" cols="12" class="z-2">
        <base-row v-if="loading" no-gutters>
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
        </base-row>
        <base-row v-else no-gutters>
          <base-col
            class="black-text flex-mblock my-4 flex flex-col items-center text-14 font-extrablack md:items-start"
            sm="4"
            cols="6"
            data-aos="fade-up"
            data-aos-duration="1000"
            :data-aos-delay="100 * i"
          >
            <h4 class="">
              {{ title }}
            </h4>

            <base-row no-gutters>
              <base-col
                class="black-text flex-mblock flex flex-col items-center text-10 font-normal sm:text-12 md:items-start"
                md="12"
              >
                <p
                  v-for="(item, index) in children"
                  :key="index"
                  class="hoverColor flex cursor-pointer leading-32"
                  @click="$router.push(item?.href)"
                >
                  {{ item?.title }}
                </p>
              </base-col>
            </base-row>
          </base-col>
        </base-row>
      </base-col>

      <base-col cols="12" order="3" class="z-2">
        <div class="hr-footer" />
        <div
          class="sm:justify-space-between block justify-center text-center sm:flex sm:p-5"
        >
          <div>
            <span class="dark-gray-text text-10 font-semibold sm:text-12">
              {{ bottomRightText }}
            </span>
          </div>
          <div>
            <span class="dark-gray-text text-10 font-semibold sm:text-12">
              {{ bottomLeftText }}
            </span>
          </div>
        </div>
      </base-col>
    </base-row>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * social for footer
       */
      children: {
        type: Array,
        default: () => [],
      },

      /**
       * the text of the bottom right footer
       */
      bottomRightText: {
        type: String,
        default: "",
      },

      /**
       * the text of the bottom left footer
       */
      bottomLeftText: {
        type: String,
        default: "",
      },

      /**
       * url image in footer
       */
      url: { type: String, default: "/img/enamad.png" },
      /**
       * skeleton loader
       */
      loading: {
        type: Boolean,
        default: false,
      },

      /**
       * socials image  item for footer
       */
      actions: {
        type: Array,
        default: () => [],
      },
    },
  };
</script>

<style scoped lang="scss">
  .circle-action {
    height: 30px;
    width: 30px;
    border-radius: 50%;
    z-index: 1;
    background-color: var(--primary);
  }
  .hr-footer {
    width: 100%;
    height: 2px;
    background-color: var(--primary);
  }
</style>
