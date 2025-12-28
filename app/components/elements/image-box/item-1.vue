<template>
  <div v-if="loading">
    <v-skeleton-loader
      class="height-skeleton-loader m-5 rounded-xl"
      :width="width"
      height=" 100%"
    />
  </div>
  <div v-else class="flex justify-center">
    <v-hover>
      <template #default="{ hover }">
        <base-img
          class="cursor-pointer rounded-xl"
          :width="width"
          :height="height"
          :src="cover"
        >
          <v-overlay
            absolute
            :color="overlayColor"
            :opacity="hover ? 0.8 : 0.4"
            class="flex flex-col items-start justify-end"
          >
            <base-row no-gutters class="">
              <base-col
                cols="10"
                class="m-4 flex flex-wrap"
                :class="hover ? colorTextHover : colorText"
              >
                <h3 class="text-bold-sm">{{ title }}</h3>
              </base-col>
            </base-row>
          </v-overlay>
        </base-img>
      </template>
    </v-hover>
  </div>
</template>

<script>
  export default {
    props: {
      /** boolean for skelete loader element */
      loading: {
        type: Boolean,
        default: false,
      },

      /** width  image card with suffix wh */
      width: {
        type: String,
        default: "20wh",
      },

      /** height image card with suffix vh  */
      height: {
        type: String,
        default: "65vh",
      },

      /**
       * color title
       */
      colorText: {
        type: String,
        default: "white-text",
      },

      /**
       * color title  when hover card
       */
      colorTextHover: {
        type: String,
        default: "white-text",
      },

      /**
       * overlay Color for image
       */
      overlayColor: {
        type: String,
        default: "rgba(0, 0, 0, 0.7)",
      },

      /**url image for background */
      cover: {
        type: String,
        required: true,
      },

      /**the title of the element*/
      title: {
        type: String,
        required: true,
      },
    },
  };
</script>

import { type } from 'os';
