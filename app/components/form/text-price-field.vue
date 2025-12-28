<template>
  <form-text-field
    v-model="inputVal"
    :bg-color="$attrs.disabled ? 'grey' : backgroundColor"
    :rules="rules"
    solo
    :hide-details="$display.xs ? 'auto' : undefined"
    flat
    class="viana-form"
    :density="density"
    :maxlength="maxlength"
    :postfix="postfix"
    v-bind="$attrs"
    :label="label"
    :required="required"
    :labelClass="labelClass"
  />
</template>

<script>
  export default {
    props: {
      modelValue: {
        type: [String, Number],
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

      rules: {
        type: Array,
        default: () => [],
      },

      maxlength: {
        type: Number,
        default: 16,
      },

      backgroundColor: {
        type: String,
        default: "grey-lighten-3",
      },

      labelClass: {
        type: String,
        default: "text-dark-gray text-right",
      },

      density: {
        type: String,
        default: "compact",
      },

      postfix: {
        type: String,
        default: "تومان",
      },
    },

    emits: ["update:modelValue"],
    computed: {
      inputVal: {
        get() {
          return filterNumber(this.modelValue);
        },

        set(val) {
          this.$emit(
            "update:modelValue",
            toEnglishNumber(val?.trim().split(",").join("")),
          );
        },
      },
    },
  };
</script>
