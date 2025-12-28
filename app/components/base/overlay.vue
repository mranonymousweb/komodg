<template>
  <transition name="fade">
    <div
      v-if="vModel"
      class="inset-0 z-50 flex items-center justify-center"
      :class="fixed ? 'fixed' : 'relative h-full w-full'"
      @click="onClickOutside"
    >
      <div
        class="absolute inset-0 transition-opacity"
        :class="[{ 'cursor-pointer': closeOnClickOutside }, color]"
      />

      <div class="relative z-10">
        <slot />
      </div>
    </div>
  </transition>
</template>

<script setup>
  const vModel = defineModel({
    type: Boolean,
    default: false,
  });

  const props = defineProps({
    closeOnClickOutside: {
      type: Boolean,
      default: true,
    },
    /**
     * If true, the overlay will be fixed for all the screen
     */
    fixed: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    color: {
      type: String,
      default: "bg-black/75",
    },
  });

  const onClickOutside = (event) => {
    if (props.closeOnClickOutside && event.target === event.currentTarget)
      vModel.value = false;
  };
</script>
