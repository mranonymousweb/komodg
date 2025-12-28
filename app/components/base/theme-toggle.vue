<template>
  <button
    class="rounded-lg p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
    @click="handleToggle"
  >
    <nuxt-icon v-if="isDark" name="ph:sun-bold" class="h-5 w-5" />
    <nuxt-icon v-else name="ph:moon-bold" class="h-5 w-5" />
  </button>
</template>

<script setup>
  import { useTheme } from "@/composables/theme";

  const { toggleTheme, getTheme, initTheme } = useTheme();

  const isDark = ref(false);

  const updateThemeState = () => {
    isDark.value = getTheme() === "dark";
  };

  const handleToggle = () => {
    toggleTheme();
    updateThemeState();
  };

  onMounted(() => {
    initTheme();
    updateThemeState();
  });
</script>
