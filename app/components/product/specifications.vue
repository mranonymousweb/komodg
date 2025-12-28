<template>
  <div>
    <div :class="classContainer">
      <div :class="className">
        <span v-if="isDote" class="ml-[1px]"> •</span>
        <span>{{ item.attribute?.name || " - " }}</span>
      </div>

      <span v-if="isColon"> : </span>

      <div :class="classValue">
        {{ item.value?.title || item.desc || " - " }}
      </div>
    </div>
    <div v-if="isDivide" class="border-b border-dotted border-dark-gray" />
  </div>
</template>

<script setup>
  defineProps({
    item: {
      type: Object,
      default: () => {},
    },
    classContainer: {
      type: String,
      default: "",
    },
    className: {
      type: String,
      default: "",
    },
    classValue: {
      type: String,
      default: "",
    },
    isColon: {
      type: Boolean,
      default: false,
    },
    isDote: {
      type: Boolean,
      default: false,
    },
    isDivide: {
      type: Boolean,
      default: false,
    },
  });
</script>
