<template>
  <base-row no-gutters>
    <base-col cols="12" class="flex items-center" :class="titleClass">
      <p class="black-text font-weight-bold text-14" :class="titleClass">
        {{ title }}
      </p>
    </base-col>
    <base-col
      v-if="label"
      cols="12"
      class="flex items-center"
      :class="labelClass"
    >
      <h2 class="black-text text-22" :class="labelClass">
        {{ label }} &nbsp;
      </h2>
      <p class="name-size" :class="nameClass"> {{ name }}</p>
    </base-col>
    <base-col
      v-if="subTitle"
      cols="12"
      class="font-weight-bold flex items-center text-14 text-primary"
      :class="subTitleClass"
    >
      <p>{{ subTitle }}</p>
    </base-col>
  </base-row>
</template>

<script setup>
  import { defineProps } from "vue";

  defineProps({
    /**The first text of the second line comes before the name */
    label: {
      type: String,
      required: true,
    },
    /**
     * The second text of the second line is the doctor's name
     */
    name: {
      type: String,
      required: true,
    },
    /**The first text is the site name */
    title: {
      type: String,
      required: true,
    },
    /**The text of the third line */
    subTitle: {
      type: String,
      required: true,
    },
    /** style class for title  */
    titleClass: {
      type: String,
      default: "",
    },
    /** style class for label  */
    labelClass: {
      type: String,
      default: "",
    },
    /** style class for name  */
    nameClass: {
      type: String,
      default: "black-text",
    },
    /** style class for subTitle  */
    subTitleClass: {
      type: String,
      default: "",
    },
  });
</script>

<style scoped lang="scss">
  .label-size {
    @apply text-lg font-bold;
  }
  .name-size {
    @apply text-2xl font-bold;
  }
  @media (max-width: 425px) {
    .name-size {
      @apply text-xl font-bold;
    }
  }
  @media (max-width: 320px) {
    .label-size {
      @apply text-sm font-light;
    }
    .name-size {
      @apply text-base font-bold;
    }
  }
</style>
