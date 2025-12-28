<template>
  <div class="form-inputs">
    <div :class="labelClass">
      {{ label }}
      <span v-if="required" class="text-error">*</span>
    </div>
    <v-combobox
      v-model="inputVal"
      :bg-color="$attrs.disabled ? 'grey' : backgroundColor"
      solo
      hide-details="auto"
      flat
      :dense="dense"
      class="rounded-lg"
      v-bind="$attrs"
    />
  </div>
</template>

<script>
  export default {
    props: {
      modelValue: {
        type: String,
        required: true,
      },

      required: {
        type: Boolean,
        default: false,
      },

      label: {
        type: String,
        default: "",
      },

      backgroundColor: {
        type: String,
        default: "grey lighten-2",
      },

      dense: {
        type: Boolean,
        default: true,
      },

      labelClass: {
        type: String,
        default: "text-dark-gray text-right",
      },
    },

    emits: ["update:modelValue"],
    computed: {
      inputVal: {
        get() {
          return this.modelValue;
        },

        set(val) {
          this.$emit("update:modelValue", toEnglishNumber((val + "")?.trim()));
        },
      },
    },
  };
</script>

<style scoped lang="scss">
  .chip-content {
    word-break: break-all;
    margin-left: 8px;
  }
</style>
