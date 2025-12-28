<template>
  <div>
    <common-panel
      :panelItems="menuStore?.menus['پنل کاربری']?.children"
      :loading="loading"
      class="h-full"
    />
  </div>
</template>

<script setup>
  ///// imports /////
  import { useMenuStore } from "@/stores/menu";

  ///// page meta /////
  definePageMeta({
    layout: "dashboard",
    middleware: "dashboard",
  });

  ///// v-models /////

  ///// props/emits /////

  ///// refs /////
  const menuStore = useMenuStore();
  const loading = ref(false);

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
  onMounted(() => {
    menuStore.getMenus();
  });
</script>
