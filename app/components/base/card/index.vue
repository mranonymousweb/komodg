<template>
  <component
    :is="to ? nuxtLink : 'div'"
    class="card card-compact"
    :class="[
      color && `bg-${color}`,
      src && 'image-full',
      outlined ? 'border border-base-300' : 'shadow-1',
    ]"
    :to="to"
  >
    <figure v-if="src">
      <base-img :src="src" />
    </figure>

    <!-- <div class="card-body">
      <slot />
    </div> -->
    <slot />
  </component>
</template>

<script setup>
  defineProps({
    src: {
      type: String,
      default: "",
    },
    color: {
      type: String,
      default: "base-100",
      validator: (value) =>
        [
          "base-100",
          "primary",
          "secondary",
          "accent",
          "info",
          "success",
          "warning",
          "error",
        ].includes(value),
    },
    outlined: {
      type: Boolean,
      default: false,
    },
    to: {
      type: String,
      default: undefined,
    },
  });

  const nuxtLink = resolveComponent("nuxt-link");
</script>
