<template>
  <div class="form-inputs">
    <div
      class="primary-text"
      :class="[{ '!text-center': centerText }, labelClass]"
    >
      {{ label }}
      <span v-if="$attrs.required" class="text-error">*</span>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      centerText: {
        type: Boolean,
        default: false,
      },

      label: {
        type: String,
        default: "",
      },

      labelClass: {
        type: String,
        default: "text-dark-gray text-right",
      },
    },
  };
</script>
