<template>
  <div
    class="base-info relative inline-flex items-center"
    @keydown.escape.prevent="close"
  >
    <button
      ref="btn"
      :aria-expanded="isOpen.toString()"
      :aria-controls="tooltipId"
      :title="ariaLabel || null"
      class="flex items-center justify-center rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2"
      :style="{ width: sizePx, height: sizePx, background: bgColor }"
      type="button"
      @mouseenter="onEnter"
      @mouseleave="onLeave"
      @focus="onFocus"
      @blur="onBlur"
      @click="onClick"
    >
      <slot name="icon">
        <nuxt-icon
          name="heroicons:exclamation-triangle"
          :style="{ fontSize: iconSize + 'px' }"
        />
      </slot>
    </button>

    <transition name="fade">
      <div
        v-if="isOpen"
        :id="tooltipId"
        role="tooltip"
        class="tooltip z-50 max-w-[280px] rounded p-2 text-left text-sm leading-5 shadow-md"
        :class="tooltipClass"
        :style="tooltipStyle"
        @mouseenter="onTooltipEnter"
        @mouseleave="onTooltipLeave"
      >
        <div v-if="html" v-html="message" />
        <div v-else>{{ message }}</div>
      </div>
    </transition>
  </div>
</template>

<script setup>
  import { ref, computed, onMounted, onBeforeUnmount } from "vue";

  const emit = defineEmits(["update:open", "open", "close"]);

  const props = defineProps({
    message: { type: String, default: "" },
    html: { type: Boolean, default: false },
    trigger: { type: String, default: "hover" },
    placement: { type: String, default: "top" },
    color: { type: String, default: "transparent" },
    tooltipBg: { type: String, default: "#111827" },
    tooltipText: { type: String, default: "#ffffff" },
    size: { type: [Number, String], default: 20 },
    delay: { type: Number, default: 120 },
    persistent: { type: Boolean, default: false },
    tooltipClass: { type: String, default: "" },
    ariaLabel: { type: String, default: "info" },
  });

  const isOpen = ref(false);
  const hoverTimer = ref(null);
  const tooltipId = `base-info-tooltip-${Math.random().toString(36).slice(2, 9)}`;
  const btn = ref(null);

  const sizePx = computed(() =>
    typeof props.size === "number" ? `${props.size}px` : props.size,
  );

  const iconSize = computed(() => Math.max(12, Number(props.size) * 0.9));
  const bgColor = computed(() => props.color);

  const tooltipStyle = computed(() => {
    const base = {
      background: props.tooltipBg,
      color: props.tooltipText,
      position: "absolute",
      padding: "8px",
    };

    switch (props.placement) {
      case "bottom":
        return {
          ...base,
          top: `calc(${sizePx.value} + 8px)`,
          left: "50%",
          transform: "translateX(-50%)",
        };
      case "left":
        return {
          ...base,
          right: `calc(${sizePx.value} + 8px)`,
          top: "50%",
          transform: "translateY(-50%)",
        };
      case "right":
        return {
          ...base,
          left: `calc(${sizePx.value} + 8px)`,
          top: "50%",
          transform: "translateY(-50%)",
        };
      default:
        return {
          ...base,
          bottom: `calc(${sizePx.value} + 8px)`,
          left: "50%",
          transform: "translateX(-50%)",
        };
    }
  });

  const open = () => {
    if (isOpen.value) return;
    isOpen.value = true;
    emit("open");
    emit("update:open", true);
  };

  const close = () => {
    if (!isOpen.value) return;
    isOpen.value = false;
    emit("close");
    emit("update:open", false);
  };

  const toggle = () => {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    isOpen.value ? close() : open();
  };

  const onEnter = () => {
    if (props.trigger !== "hover") return;
    clearTimeout(hoverTimer.value);
    hoverTimer.value = setTimeout(open, props.delay);
  };

  const onLeave = () => {
    if (props.trigger !== "hover") return;
    clearTimeout(hoverTimer.value);
    hoverTimer.value = setTimeout(() => {
      if (!props.persistent) close();
    }, props.delay);
  };

  const onTooltipEnter = () => {
    if (!props.persistent) return;
    clearTimeout(hoverTimer.value);
  };

  const onTooltipLeave = () => {
    if (!props.persistent) return;
    hoverTimer.value = setTimeout(close, props.delay);
  };

  const onFocus = () => {
    if (props.trigger === "focus" || props.trigger === "hover") open();
  };

  const onBlur = () => {
    if (props.trigger === "focus") close();
  };

  const onClick = () => {
    if (props.trigger === "click") toggle();
  };

  const onDocClick = (e) => {
    if (!btn.value) return;
    const root = btn.value.closest(".base-info");
    if (!root) return;
    if (!root.contains(e.target) && props.trigger === "click") close();
  };

  onMounted(() => {
    document.addEventListener("click", onDocClick);
  });

  onBeforeUnmount(() => {
    document.removeEventListener("click", onDocClick);
    clearTimeout(hoverTimer.value);
  });

  defineExpose({ open, close, toggle, isOpen });
</script>

<style scoped lang="scss">
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.12s ease;
  }
  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  .tooltip {
    border-radius: 6px;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.18);
  }
</style>
