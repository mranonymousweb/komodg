<template>
  <div class="text-el">
    <h2
      class="mb-1 text-center text-16 font-bold text-dark-gray sm:text-start sm:text-20"
      >{{ title }}</h2
    >
    <div v-if="$display.smAndUp" class="line" />
    <ul
      class="list-position mt-5 text-start text-12 leading-24 text-dark-gray sm:text-16 sm:leading-32"
    >
      <li v-for="item in items" :key="item">
        {{ item }}
      </li>
    </ul>
  </div>
</template>

<script>
  export default {
    props: {
      /**
       * title of the text element
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * text
       */
      items: {
        type: Object,
        required: true,
      },
    },
  };
</script>

<style scoped lang="scss">
  .text-el .line {
    width: 100%;
    height: 1px;
    background: var(--dark-black);
  }
</style>
