<template>
  <div class="base-input form-inputs">
    <div v-if="label" class="text-14" :class="labelClass">
      {{ label }}
      <span v-if="required" class="text-error">*</span>
    </div>

    <div class="relative flex gap-2">
      <progress
        :class="
          loading
            ? 'progress progress-primary absolute left-0 right-0 top-0 z-20 mx-2 block h-1 w-[calc(100%-1rem)]'
            : 'hidden'
        "
      />
      <div :class="inputClass" class="flex flex-1">
        <div :class="inputContentClass" class="flex-1">
          <slot />
        </div>

        <div v-if="postfix" class="px-2 text-gray-700" :class="postfixClass">
          {{ postfix }}
        </div>
      </div>
      <base-btn
        v-if="isOuterBtn"
        v-bind="btnAttrs"
        :class="btnClass"
        @click="emit('btnClick')"
      >
        <slot name="btn">
          <span v-if="btnText">
            {{ btnText }}
          </span>
        </slot>
      </base-btn>
    </div>
    <div
      v-if="hint && !errorMessage?.length"
      class="h-[1rem] text-start text-12 text-light-gray"
    >
      {{ hint }}
    </div>
    <div
      v-else-if="!hideDetails"
      class="h-[1rem] text-start text-12 text-error"
    >
      {{ errorMessage }}
    </div>
  </div>
</template>

<script setup>
  const vModel = defineModel({
    type: [String, Number, Object],
    default: "",
  });

  const emit = defineEmits(["btnClick"]);

  const props = defineProps({
    rules: {
      type: Array,
      default: () => [],
    },
    label: {
      type: String,
      default: "",
    },
    labelClass: {
      type: [String, Object],
      default: "text-dark-gray",
    },
    inputClass: {
      type: [String, Object],
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
    required: {
      type: Boolean,
      default: false,
    },
    hideDetails: {
      type: Boolean,
      default: false,
    },
    btnText: {
      type: String,
      default: "",
    },
    btnClass: {
      type: String,
      default: "",
    },
    btnAttrs: {
      type: Object,
      default: () => ({}),
    },
    isOuterBtn: {
      type: Boolean,
      default: false,
    },
    hint: {
      type: String,
      default: "",
    },
    postfix: {
      type: String,
      default: "",
    },
    postfixClass: {
      type: String,
      default: "",
    },
    inputContentClass: {
      type: String,
      default: "",
    },
    // todo-k: this is fix warning ? is it true ? in project page or projects
    modelValue: {
      type: [String, Number, Object],
      default: "",
    },
    id: {
      type: Number,
      default: () => Math.ceil(Math.random() * 1000),
    },
  });

  const errorMessage = ref("");
  const isValid = ref(true);
  const form = inject("form", null);

  const validate = () => {
    errorMessage.value = "";

    if (!props.rules.length) {
      isValid.value = true;

      return true;
    }

    for (const rule of props.rules) {
      if (typeof rule !== "function") continue;

      const result = rule(vModel.value);

      if (result !== true) {
        errorMessage.value = result;
        isValid.value = false;

        return false;
      }
    }

    isValid.value = true;

    return true;
  };

  const reset = () => {
    vModel.value = "";
    errorMessage.value = "";
    isValid.value = true;
  };

  const resetValidation = () => {
    errorMessage.value = "";
    isValid.value = true;
  };

  watch(vModel, () => {
    validate?.();
  });

  onMounted(() => {
    if (!form) return;

    form.register({
      id: props.id,
      validate,
      reset,
      resetValidation,
    });
  });

  onBeforeUnmount(() => {
    if (!form) return;

    form.unregister({
      id: props.id,
      validate,
      reset,
      resetValidation,
    });
  });

  defineExpose({ validate, reset, resetValidation });
</script>

<style scoped lang="scss">
  .base-input {
    & input {
      width: 100%;
      padding: 8px;
      border: 1px solid #ddd;
      border-radius: 4px;
    }

    & input.error {
      border-color: red;
    }
  }

  label {
    display: block;
    margin-bottom: 4px;
  }
</style>
