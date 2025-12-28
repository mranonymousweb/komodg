<template>
  <teleport to="body">
    <transition name="fade">
      <div
        v-if="vModel"
        class="modal modal-open"
        :class="parentContentClass"
        @click="handleOverlayClick"
      >
        <div class="modal-box" :class="contentClass" @click.stop>
          <slot />
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup>
  const vModel = defineModel({
    type: Boolean,
    default: false,
  });

  const props = defineProps({
    closeOnOverlayClick: {
      type: Boolean,
      default: true,
    },
    contentClass: {
      type: String,
      default: "",
    },
    parentContentClass: {
      type: String,
      default: "",
    },
  });

  const handleOverlayClick = () => {
    if (!props.closeOnOverlayClick) return;

    vModel.value = false;
  };

  const handleEscape = (e) => {
    if (e.key === "Escape" && vModel.value) vModel.value = false;
  };

  onMounted(() => {
    document.addEventListener("keydown", handleEscape);
  });

  onBeforeUnmount(() => {
    document.removeEventListener("keydown", handleEscape);
  });
</script>
