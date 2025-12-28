<template>
  <base-btn
    flat
    :height="btnHeight"
    :width="btnWidth"
    :color="btnBg"
    :rounded="btnRounded"
    class="button white-text bg-black"
    :class="btnStyle"
    @:click="setCellphone"
  >
    {{ buttonText }}
  </base-btn>
</template>

<script setup>
  defineProps({
    /**
     * set the text for the button
     */
    buttonText: {
      type: String,
      default: "متن",
    },

    /**
     * button styles
     */
    btnStyle: {
      type: String,
      default: "",
    },

    /**
     * height of button
     */
    btnHeight: {
      type: String,
      default: "48px",
    },

    /**
     *background of button
     */
    btnBg: {
      type: String,
      default: "var(--secondary) !important",
    },

    /**
     * set the whidth for button
     */
    btnWidth: {
      type: String,
      default: "100%",
    },

    /**
     * rounded of button
     */
    btnRounded: {
      type: String,
      default: "16",
    },
  });
</script>
