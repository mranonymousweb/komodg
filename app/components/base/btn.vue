<template>
  <component
    :is="to ? nuxtLink : 'button'"
    :to="to"
    :class="[
      sizeClasses,
      variantClasses,
      {
        'btn-block': block,
        'btn-disabled pointer-events-none': loading || disabled,
        'btn-circle': circle,
        'btn-square': square,
        'no-animation': noAnimation,
        'h-fit min-h-fit': fit,
      },
    ]"
    class="btn relative space-x-2 !outline-none"
    :disabled="disabled || loading || undefined"
  >
    <span
      v-if="loading"
      class="loading loading-dots loading-md absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
    />

    <span class="flex items-center" :class="{ 'opacity-0': loading }">
      <span v-if="(iconImgSrc || icon) && !loading">
        <slot name="icon">
          <nuxt-img
            v-if="iconImgSrc"
            :src="iconImgSrc"
            :alt="iconImgAlt"
            class="h-4 w-4"
            v-bind="iconAttrs"
          />
          <nuxt-icon v-else :name="icon" :size="iconSize" v-bind="iconAttrs" />
        </slot>
      </span>

      <slot />
    </span>
  </component>
</template>

<script setup>
  import { computed } from "vue";

  const props = defineProps({
    variant: {
      type: String,
      default: "filled",
      validator: (value) =>
        ["filled", "outlined", "text", "tonal"].includes(value),
    },
    color: {
      type: String,
      default: "primary",
    },
    size: {
      type: String,
      default: "md",
      validator: (value) => ["xs", "sm", "md", "lg"].includes(value),
    },
    block: Boolean,
    disabled: Boolean,
    loading: Boolean,
    circle: Boolean,
    square: Boolean,
    noAnimation: Boolean,
    fit: Boolean,
    icon: {
      type: String,
      default: "",
    },
    iconImgSrc: {
      type: String,
      default: "",
    },
    iconImgAlt: {
      type: String,
      default: "button icon",
    },
    iconAttrs: {
      type: Object,
      default: () => ({}),
    },
    to: {
      type: String,
      default: "",
    },
  });

  const nuxtLink = resolveComponent("nuxt-link");

  const sizeClasses = computed(
    () =>
      ({
        xs: "btn-xs",
        sm: "btn-sm",
        md: "btn-md",
        lg: "btn-lg",
      })[props.size],
  );

  const iconSize = computed(
    () =>
      ({
        sm: "20",
        md: "24",
        lg: "32",
      })[props.size],
  );

  // const variantClasses = computed(() => {
  //   const variants = {
  //     filled: {
  //       primary: "btn-primary",
  //       secondary: "btn-secondary",
  //       success: "btn-success",
  //       error: "btn-error",
  //       warning: "btn-warning",
  //       info: "btn-info",
  //     },
  //     outlined: {
  //       primary: "btn-outline btn-primary",
  //       secondary: "btn-outline btn-secondary",
  //       success: "btn-outline btn-success",
  //       error: "btn-outline btn-error",
  //       warning: "btn-outline btn-warning",
  //       info: "btn-outline btn-info",
  //     },
  //     text: {
  //       primary: "btn-ghost text-primary",
  //       secondary: "btn-ghost text-secondary",
  //       success: "btn-ghost text-success",
  //       error: "btn-ghost text-error",
  //       warning: "btn-ghost text-warning",
  //       info: "btn-ghost text-info",
  //     },
  //     tonal: {
  //       primary:
  //         "bg-primary/10 hover:bg-primary/20 text-primary border-transparent hover:border-transparent",
  //       secondary:
  //         "bg-secondary/10 hover:bg-secondary/20 text-secondary hover:border-transparent border-transparent hover:border-transparent",
  //       success:
  //         "bg-success/10 hover:bg-success/20 text-success border-transparent hover:border-transparent",
  //       error:
  //         "bg-error/10 hover:bg-error/20 text-error border-transparent hover:border-transparent",
  //       warning:
  //         "bg-warning/10 hover:bg-warning/20 text-warning border-transparent hover:border-transparent",
  //       info: "bg-info/10 hover:bg-info/20 text-info border-transparent hover:border-transparent",
  //     },
  //   };

  //   return variants[props.variant][props.color];
  // });

  const variantClasses = computed(() => {
    const variants = {
      filled: `btn-${props.color}`,
      outlined: `btn-outline btn-${props.color}`,
      text: `btn-ghost text-${props.color} hover:bg-transparent`,
      tonal: `bg-${props.color}/10 text-${props.color} hover:bg-${props.color}/20 border-transparent hover:border-transparent`,
      solid: `bg-${props.color} text-white border-0 hover:text-${props.color} hover:bg-[#dbe5f8] transition-all duration-300`,
    };

    return variants[props.variant];
  });
</script>
