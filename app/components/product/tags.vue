<template>
  <div class="flex flex-wrap">
    <div v-for="(item, index) in tags" :key="index" class="mb-2 ml-3">
      <nuxt-link :to="`/${urlPrefix}?tag=${item?.slug}`" class="no-underline">
        <base-chip
          class="h-[34px] rounded-8 border-none bg-primary text-12 text-white"
          size="lg"
        >
          # {{ item?.name }}
        </base-chip>
      </nuxt-link>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    tags: {
      type: Array,
      required: true,
    },
    urlPrefix: {
      type: String,
      default: "",
    },
  });
</script>
