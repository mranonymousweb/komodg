<template>
  <div ref="menuRef" class="relative inline-block">
    <!-- Activator slot -->
    <div ref="activatorRef" class="cursor-pointer" @click="toggle">
      <slot name="activator" />
    </div>

    <!-- Menu content -->
    <transition
      enter-active-class="transition duration-100 ease-out"
      enter-from-class="transform scale-95 opacity-0"
      enter-to-class="transform scale-100 opacity-100"
      leave-active-class="transition duration-75 ease-in"
      leave-from-class="transform scale-100 opacity-100"
      leave-to-class="transform scale-95 opacity-0"
    >
      <div v-if="isOpen" ref="contentRef">
        <!-- :style="menuPosition" -->
        <div>
          <slot />
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
  import { ref, nextTick } from "vue";
  import { useClickOutside } from "@/composables/click-outside";

  // Refs
  const isOpen = ref(false);
  const menuRef = ref(null);
  const activatorRef = ref(null);
  const contentRef = ref(null);

  const menuPosition = ref({
    top: "0px",
    left: "0px",
  });

  // Methods
  const updatePosition = () => {
    const activator = activatorRef.value;
    const content = contentRef.value;

    if (!activator || !content) return;

    const activatorRect = activator.getBoundingClientRect();

    menuPosition.value = {
      top: `${activatorRect.bottom}px`,
      left: `${activatorRect.left}px`,
    };
  };

  const toggle = async () => {
    isOpen.value = !isOpen.value;
    if (!isOpen.value) return;

    await nextTick();
    updatePosition();
  };

  const close = () => {
    isOpen.value = false;
  };

  // Use the click outside composable
  useClickOutside(menuRef, close);
</script>

<style scoped lang="scss">
  /* ... styles remain the same ... */
</style>
