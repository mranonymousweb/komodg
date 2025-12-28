<template>
  <div v-if="loading">
    <base-row class="w-full">
      <base-col cols="12" md="6" class="order-2 flex flex-col gap-4 md:order-1">
        <base-skeleton width="50%" height="40px" class="!rounded-12" />
        <base-skeleton height="" class="min-h-[100px] flex-1 !rounded-12" />
        <div class="flex items-center justify-center gap-4">
          <base-skeleton width="" height="48px" class="flex-1 !rounded-12" />
          <base-skeleton width="" height="48px" class="flex-1 !rounded-12" />
        </div>
      </base-col>
      <base-col
        cols="12"
        md="6"
        class="order-1 flex items-center justify-center md:order-2"
      >
        <base-skeleton width="250px" height="250px" class="!rounded-full" />
      </base-col>
    </base-row>
  </div>
  <div v-else>
    <base-row>
      <base-col
        :cols="horizontal ? 12 : 6"
        :order="inverted ? 2 : 1"
        class="flex flex-col justify-center"
        :class="
          horizontal ? 'items-center' : inverted ? 'items-end' : 'items-start'
        "
      >
        <div class="w-[75%]" :class="horizontal ? 'text-center' : ''">
          <h3
            v-if="title"
            class="mb-5 text-20 font-extrabold leading-32 text-dark-gray"
            >{{ title }}</h3
          >
          <div
            class="text-justify text-12 font-normal leading-24 text-dark-gray md:text-16"
            v-html="desc"
          />
        </div>
      </base-col>
      <base-col
        ref=""
        :cols="horizontal ? 12 : 6"
        :order="inverted ? 1 : 2"
        class="flex items-center"
        :class="[
          horizontal
            ? 'justify-center'
            : inverted
              ? 'justify-start'
              : 'justify-end',
        ]"
      >
        <base-img :src="img" max-width="400px" />
      </base-col>
    </base-row>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * title of text box
       */
      title: {
        type: String,
        default: null,
      },

      /**
       * description of title
       */
      desc: {
        type: String,
        required: true,
      },

      /**
       * image url
       */
      img: {
        type: String,
        required: true,
      },

      /**
       * horizontal for the cols of base-col if false => 6 and if true => 12
       */
      horizontal: {
        type: Boolean,
        default: false,
      },

      /**
       * for change the order of base-col
       */
      inverted: {
        type: Boolean,
        default: false,
      },

      /**
       * loading of component
       */
      loading: {
        type: Boolean,
        default: false,
      },
    },
  };
</script>
