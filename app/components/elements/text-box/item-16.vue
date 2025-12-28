<template>
  <a :href="link">
    <span>محصول {{ isAdd ? "به" : "از" }} </span>
    <span> لیست مقایسه </span>
    <span> {{ message }}</span>
    <span>برای مشاهده کلیک کنید</span>
  </a>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    message: {
      type: String,
      default: "",
    },
    link: {
      type: String,
      default: "",
    },
    isAdd: {
      type: Boolean,
      defalult: "",
    },
  });

  ///// refs /////
  //   const nuxtLink = resolveComponent("nuxt-link");

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>

<style lang="scss" scoped>
  .underline {
    text-underline-offset: auto;
    color: "blue";
  }
</style>
