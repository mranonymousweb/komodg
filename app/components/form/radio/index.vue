<template>
  <div class="flex items-center gap-2">
    <input
      type="radio"
      :name="name"
      class="radio cursor-pointer checked:bg-primary"
      :class="[
        error ? 'radio-error' : `radio-${color}`,
        size ? `radio-${size}` : '',
        disabled ? 'cursor-not-allowed opacity-50' : '',
      ]"
      :value="value"
      :checked="isEqual(modelValue, value)"
      :disabled="disabled"
      @change="handleChange"
    />

    <div class="cursor-pointer">
      <label class="cursor-pointer text-14">
        {{ label }}
      </label>
      <small v-if="subTitle" class="block max-w-80 text-10">
        {{ subTitle }}
      </small>
    </div>
  </div>
</template>

<script setup>
  import { isEqual } from "lodash-es";

  const emit = defineEmits(["update:modelValue"]);

  const props = defineProps({
    label: {
      type: String,
      default: "",
    },
    subTitle: {
      type: String,
      default: "",
    },
    value: {
      type: [String, Number, Object],
      required: true,
    },
    modelValue: {
      type: [String, Number, Object],
      default: "",
    },
    name: {
      type: String,
      default: "",
    },
    color: {
      type: String,
      default: "primary",
    },
    size: {
      type: String,
      default: "md",
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    error: {
      type: Boolean,
      default: false,
    },
  });

  const radioGroup = inject("radio-group", null);

  const modelValue = computed(() =>
    radioGroup ? radioGroup.modelValue.value : props.modelValue,
  );

  const name = computed(() =>
    radioGroup ? radioGroup.name.value : props.name,
  );

  const color = computed(() =>
    radioGroup ? radioGroup.color.value : props.color,
  );

  const size = computed(() =>
    radioGroup ? radioGroup.size.value : props.size,
  );

  const disabled = computed(() =>
    radioGroup ? radioGroup.disabled.value : props.disabled,
  );

  const error = computed(() =>
    radioGroup ? radioGroup.error.value : props.error,
  );

  const handleChange = () => {
    if (radioGroup) {
      radioGroup.updateModel(props.value);
    } else {
      emit("update:modelValue", props.value);
    }
  };
</script>
