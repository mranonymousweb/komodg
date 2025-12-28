<template>
  <div class="tooltip" :data-tip="text" :class="tooltipPositionClass">
    <slot />
  </div>
</template>

<script setup>
  const props = defineProps({
    text: {
      type: String,
      required: true,
    },
    position: {
      type: String,
      default: "bottom",
      validator: (value) => ["top", "bottom", "left", "right"].includes(value),
    },
  });

  const tooltipPositionClass = computed(() => {
    switch (props.position) {
      case "top":
        return "tooltip-top";
      case "bottom":
        return "tooltip-bottom";
      case "left":
        return "tooltip-left";
      case "right":
        return "tooltip-right";
      default:
        return "tooltip-bottom";
    }
  });
</script>
