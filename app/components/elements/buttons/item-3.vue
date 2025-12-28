<template>
  <button :class="buttonClass" :disabled="isDisabled" @click="handleClick">
    {{ label }}
  </button>
</template>

<script>
  /**
   * Button component for user interactions.
   *
   * @component
   */
  export default {
    props: {
      /**
       * The text displayed on the button.
       */
      label: {
        type: String,
        required: true,
      },

      /**
       * Defines the button style.
       */
      type: {
        type: String,
        default: "primary",
      },

      /**
       * If true, the button is disabled and non-interactive.
       */
      isDisabled: {
        type: Boolean,
        default: false,
      },

      /**
       * Function to handle the click event.
       */
      onClick: {
        type: Function,
        default: () => {},
      },
    },

    computed: {
      buttonClass() {
        return `btn btn-${this.type}`;
      },
    },

    methods: {
      handleClick() {
        if (this.isDisabled) return;

        this.onClick();
      },
    },
  };
</script>
