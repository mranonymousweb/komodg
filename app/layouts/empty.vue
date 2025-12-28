<template>
  <client-only>
    <slot />
  </client-only>
</template>

<script setup>
  import { useMenuStore } from "@/stores/menu";
  import { useSettingStore } from "@/stores/setting";

  const settingStore = useSettingStore();
  const menuStore = useMenuStore();

  await callOnce(async () => {
    console.time("onServerPrefetch");
    await Promise.all([settingStore.getSettings(), menuStore.getMenus()]);
    console.timeEnd("onServerPrefetch");
  });
</script>
