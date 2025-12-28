<template>
  <div class="flex-center google-container flex flex-col">
    <v-progress-circular indeterminate color="var(--primary)" />
    <div class="mt-3 text-26 font-semibold">در حال پردازش...</div>
  </div>
</template>

<script setup>
  import { useUserApi } from "@/composables/models/user/api";

  const route = useRoute();

  const { googleCallback } = useUserApi();

  onMounted(() => {
    googleCallback(route.query);
  });
</script>

<style lang="scss" scoped>
  .google-container {
    height: 60vh;
    width: 100%;
  }
</style>
