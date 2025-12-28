<template>
  <chat-list class="pt-4 md:pt-2" />
</template>

<script setup>
  definePageMeta({
    layout: "chat",
    middleware: "dashboard",
  });
</script>

<style lang="scss" scoped></style>
