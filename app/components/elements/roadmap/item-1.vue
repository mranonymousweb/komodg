<template>
  <base-row>
    <base-col v-if="desc" :cols="horizontal ? 12 : 6" class="px-4 sm:px-3">
      <div>
        <p class="text-center text-12 leading-20 sm:text-16 sm:leading-24">{{
          desc
        }}</p>
      </div>
    </base-col>
    <base-col :cols="horizontal ? 12 : 6">
      <div class="flex justify-center px-10 sm:px-0">
        <base-img :src="img" :max-width="$display.xs ? '200px' : '1200px'" />
      </div>
    </base-col>
  </base-row>
</template>

<script>
  export default {
    props: {
      /**
       * set the breackPoint to col=12
       */
      horizontal: {
        type: Boolean,
        default: false,
      },

      /**
       * image address
       */
      img: {
        type: String,
        default: "",
      },

      /**
       * text
       */
      desc: {
        type: String,
        required: true,
      },
    },
  };
</script>
