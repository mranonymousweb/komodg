<template>
  <form-input
    :modelValue="vModel"
    :rules="rules"
    :required="required"
    :label="label"
    :labelClass="labelClass"
    :inputClass="[
      'form-file-input !items-start !px-0 !block',
      {
        'form-filled': variant == 'filled',
        'form-outlined': variant == 'outlined',
        'focus-within:border-primary':
          variant == 'outlined' && !$attrs.disabled,
        [`!bg-${backgroundColor}`]: !!backgroundColor,
      },
    ]"
    class="form-file"
  >
    <div class="flex w-full items-center gap-2">
      <input
        v-bind="$attrs"
        ref="fileInput"
        type="file"
        class="file-input block w-full !border-none bg-transparent !outline-none"
        :disabled="$attrs.disabled"
        @change="handleFileChange"
      />
      <span
        v-if="fileName"
        class="max-w-[200px] truncate text-sm text-gray-500"
      >
        {{ fileName }}
      </span>
    </div>
  </form-input>
</template>

<script setup>
  import { ref, computed } from "vue";

  const emit = defineEmits(["update:modelValue"]);

  const props = defineProps({
    modelValue: {
      type: [File, String],
      required: true,
    },
    rules: {
      type: Array,
      default: () => [],
    },
    label: {
      type: String,
      default: "",
    },
    required: {
      type: Boolean,
      default: false,
    },
    backgroundColor: {
      type: String,
      default: "",
    },
    labelClass: {
      type: String,
      default: "text-gray-600 text-right",
    },
    variant: {
      type: String,
      default: "filled",
    },
    rounded: {
      type: String,
      default: "12px",
    },
  });

  const fileInput = ref(null);
  const fileName = ref("");

  const vModel = computed({
    get: () => props.modelValue,
    set: (val) => emit("update:modelValue", val),
  });

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    vModel.value = file;
    fileName.value = file ? file.name : "";
  };
</script>

<style lang="scss">
  .form-file-input {
    border-radius: v-bind(rounded) !important;
    input {
      height: auto !important;
    }
  }
</style>
