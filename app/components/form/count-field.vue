<template>
  <div
    class="dark-seafoan-bg count-container white-text flex items-center rounded-16"
    :class="dense ? 'count-container-dense' : 'count-container'"
  >
    <base-btn fab icon x-small dark :disabled="loading" @click.stop="increase">
      <nuxt-icon> mdi-plus </nuxt-icon>
    </base-btn>
    <!-- <input v-model="inputVal" type="number" maxlength="3" max="999" /> -->
    <v-progress-circular
      v-if="loading"
      indeterminate
      size="20"
      class="flex-1 text-center"
    />
    <b v-else class="flex-1 text-center">
      {{ inputVal }}
    </b>
    <base-btn fab icon x-small dark :disabled="loading" @click.stop="decrease">
      <nuxt-icon> {{ inputVal > 1 ? "mdi-minus" : "mdi-delete" }} </nuxt-icon>
    </base-btn>
  </div>
</template>

<script>
  export default {
    props: {
      modelValue: {
        type: String,
        required: true,
      },

      dense: {
        type: Boolean,
        default: false,
      },

      loading: {
        type: Boolean,
        default: false,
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

    methods: {
      decrease() {
        if (this.inputVal <= 0) return;

        this.inputVal = +this.inputVal - 1;
      },

      increase() {
        this.inputVal = +this.inputVal + 1;
      },
    },
  };
</script>

<style scoped lang="scss">
  .count-container {
    height: 3.5rem;

    &-dense {
      height: 3rem;
    }
  }
</style>
