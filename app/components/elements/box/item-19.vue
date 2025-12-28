<template>
  <section class="item-content rounded-16 p-5 sm:p-7">
    <div class="mb-5 flex items-center sm:mb-4">
      <span class="pl-4">
        <base-img
          class="logo"
          width="40"
          height="40"
          :src="icon"
          spaceBetween="24"
          :keyboard="true"
        />
      </span>
      <b class="text-16 font-bold leading-20 text-dark-gray">{{ title }}</b>
    </div>

    <div
      class="text-justify text-12 font-normal leading-24 text-dark-gray sm:mb-5 sm:text-16"
      v-html="desc"
    />
  </section>
</template>

<script>
  export default {
    props: {
      /**
       * this is the title
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * this is the text of title
       */
      desc: {
        type: String,
        required: true,
      },

      /**
       * image url
       */
      icon: {
        type: String,
        required: true,
      },
    },
  };
</script>

<style scoped lang="scss">
  .item-content {
    background-color: #ffffffab;
  }
</style>
