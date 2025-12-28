<template>
  <div class="flex flex-col flex-nowrap items-center justify-between gap-3">
    <base-img
      contain
      width="100%"
      :src="imgSrc"
      :height="height"
      :class="classImage"
      class=""
    />
    <p class="text-14" :class="classText">
      {{ text }}
    </p>
  </div>
</template>

<script setup>
  defineProps({
    imgSrc: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },

    classText: {
      type: String,
      default: "",
    },
    classImage: {
      type: String,
      default: "",
    },
    height: {
      type: String,
      default: "40px",
    },
  });
</script>
