<template>
  <form-input
    :modelValue="vModel"
    :rules="rules"
    :required="required"
    :label="label"
    :hideDetails="hideDetails"
    :labelClass="labelClass"
    :inputClass="[
      'form-text-field-input',
      {
        'form-filled': variant == 'filled',
        'form-outlined': variant == 'outlined',
        'focus-within:border-primary':
          variant == 'outlined' && !$attrs.disabled,
      },
      contentClass,
    ]"
    :loading="loading"
    :btnAttrs="btnAttrs"
    :btnText="btnText"
    :btnClass="btnClass"
    :isOuterBtn="isOuterBtn"
    :postfix="postfix"
    :postfixClass="postfixClass"
    :autocomplete="$attrs.autocomplete || 'off'"
    inputContentClass="flex items-center"
    @btnClick="$emit('btnClick')"
  >
    <!-- class="form-text-field" -->
    <input
      ref="inputRef"
      v-model="vModel"
      :class="[
        noBackground
          ? 'bg-transparent'
          : $attrs.disabled
            ? 'bg-gray-200'
            : `${backgroundColor}`,
        density === 'compact' ? 'sm:text h-8' : 'h-10',
        inputClass,
      ]"
      :disabled="$attrs.disabled"
      :autofocus="focus"
      :autocomplete="$attrs.autocomplete || 'off'"
      v-bind="$attrs"
      :type="password ? (showPassword ? 'text' : 'password') : $attrs.inputType"
      @keyup.enter="$emit('keyupEnter', $event)"
    />

    <base-btn
      v-if="password || $attrs.appendIcon"
      type="button"
      :class="iconClass"
      :loading="loading"
      class="btn btn-circle btn-ghost btn-sm !h-fit !min-h-fit"
      @click="onAppendClick"
    >
      <nuxt-icon
        v-if="password"
        :name="showPassword ? 'i-mdi-eye' : 'i-mdi-eye-off'"
        size="24"
      />
      <nuxt-icon v-else :name="$attrs.appendIcon" class="lg:text" size="24" />
    </base-btn>
  </form-input>
</template>

<script setup>
  import { computed, ref } from "vue";

  const emit = defineEmits([
    "keyupEnter",
    "update:modelValue",
    "iconClick",
    "click:append",
    "btnClick",
  ]);

  const props = defineProps({
    modelValue: {
      type: [String, Number, Object],
      default: "",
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
    password: {
      type: Boolean,
      default: false,
    },
    noBackground: {
      type: Boolean,
      default: false,
    },
    backgroundColor: {
      type: String,
      default: "white",
    },
    focus: {
      type: Boolean,
      default: false,
    },
    labelClass: {
      type: String,
      default: "text-dark-gray text-right",
    },
    iconClass: {
      type: String,
      default: "text-black",
    },
    density: {
      type: String,
      default: "compact",
    },
    postfix: {
      type: String,
      default: "",
    },
    variant: {
      type: String,
      default: "filled",
    },
    height: {
      type: String,
      default: "unset",
    },
    rounded: {
      type: String,
      default: "12px",
    },
    hideDetails: {
      type: Boolean,
      default: false,
    },
    postfixClass: {
      type: String,
      default: "",
    },
    contentClass: {
      type: String,
      default: "",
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
    inputClass: {
      type: String,
      default: "",
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const showPassword = ref(false);

  const vModel = computed({
    get: () => props.modelValue,
    set: (val) => emit("update:modelValue", toEnglishNumber(val?.trim())),
  });

  const inputRef = ref(null);

  const onAppendClick = () => {
    if (props.password) {
      showPassword.value = !showPassword.value;
      nextTick(() => {
        inputRef.value?.focus({ preventScroll: true });
      });
    } else {
      emit("click:append", vModel.value);
    }

    emit("iconClick", vModel.value);
  };

  watch(
    () => props.focus,
    (newValue) => {
      if (!newValue) return;

      nextTick(() => {
        inputRef.value?.focus({ preventScroll: true });
      });
    },
    { immediate: true },
  );
</script>

<style lang="scss">
  .form-text-field-input {
    border-radius: v-bind(rounded) !important;
    background-color: v-bind(backgroundColor) !important;
    input {
      height: v-bind(height) !important;
      width: 100%;
    }
  }
</style>
