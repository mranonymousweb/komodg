<template>
  <section class="item-content rounded-16 p-7">
    <div class="mb-4 flex items-center">
      <span class="pl-4">
        <base-img
          class="logo"
          width="40"
          :src="icon"
          spaceBetween="24"
          :keyboard="true"
        />
      </span>
      <b class="text-16 font-bold leading-20">{{ title }}</b>
    </div>
    <p class="text-16 font-normal leading-20">
      {{ desc }}
    </p>
  </section>
</template>

<script>
  export default {
    props: {
      /**
       * this is title
       */
      title: {
        type: String,
        required: true,
      },

      /**
       * this is text for title (subtitle)
       */
      desc: {
        type: String,
        required: true,
      },

      /**
       * this is image address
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
