<template>
  <div>
    <div
      class="text-justify text-16 font-normal leading-[24px] text-dark-gray"
      v-html="excerpt"
    />
  </div>
</template>

<script setup>
  defineProps({
    excerpt: {
      type: String,
      default: "",
    },
  });
</script>
