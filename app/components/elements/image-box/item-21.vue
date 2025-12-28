<template>
  <nuxt-link :to="link" class="mb-20 mt-20 w-full cursor-pointer">
    <base-img class="w-full rounded-20 p-0" width="100%" :src="src" contain />
  </nuxt-link>
</template>

<script setup>
  defineProps({
    link: {
      type: String,
      default: "",
    },
    src: {
      type: String,
      default: "",
    },
  });
</script>
