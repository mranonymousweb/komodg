<template>
  <section :class="loading ? 'bg-white' : 'light-blue-bg'">
    <v-container v-if="loading">
      <base-row>
        <base-col
          :cols="horizontal ? 12 : 6"
          :order="inverted ? 2 : 1"
          class="align-content-center"
        >
          <v-skeleton-loader />
        </base-col>
        <base-col :cols="horizontal ? 12 : 6" :order="inverted ? 1 : 2">
          <v-skeleton-loader type="heading" />
          <v-skeleton-loader type="list-item-three-line" />
          <v-skeleton-loader type="button" />
        </base-col>
      </base-row>
    </v-container>
    <v-container v-else>
      <base-row>
        <base-col
          :cols="horizontal ? 12 : 6"
          :order="inverted ? 2 : 1"
          class="align-content-center"
        >
          <div class="expand flex items-center justify-center">
            <base-img :src="img" max-width="500px" />
          </div>
        </base-col>
        <base-col :cols="horizontal ? 12 : 6" :order="inverted ? 1 : 2">
          <div class="flex h-full flex-col items-center justify-center px-9">
            <div class="mb-10">
              <b class="leading-48 text-32 font-extrabold">{{ title }}</b>
            </div>
            <p class="mb-8 text-justify text-16 leading-24">{{ desc }}</p>
            <base-btn
              variant="solo"
              rounded="16"
              class="secondary-bg w-full text-justify text-16 font-bold leading-24"
              color="white"
              height="41px"
            >
              {{ btnText }}
            </base-btn>
          </div>
        </base-col>
      </base-row>
    </v-container>
  </section>
</template>

<script>
  export default {
    props: {
      /**
       * title text
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * desc: paragraph, your text
       */
      desc: {
        type: String,
        required: true,
      },

      /**
       * text button
       */
      btnText: {
        type: String,
        default: "ثبت درخواست",
      },

      /**
       * img address
       */
      img: {
        type: String,
        required: true,
      },

      /**
       * reverse base-cols order
       */
      inverted: {
        type: Boolean,
        default: false,
      },

      /**
       * convert the elements to horizontal
       */
      horizontal: {
        type: Boolean,
        default: false,
      },

      /**
       * for skeleton loader show and hide
       */
      loading: {
        type: Boolean,
        required: true,
      },
    },
  };
</script>
