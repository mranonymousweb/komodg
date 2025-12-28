<template>
  <div flat class="rounded-12 bg-primary p-3 text-white">
    <nuxt-link :to="`/products/${code}`">
      <div class="flex items-center">
        <base-img
          :src="img"
          width="30px"
          height="30px"
          cover
          class="ml-2 rounded-12"
        />
        <span class="line-clamp-1 text-12 text-white md:text-16">
          {{ title }}
        </span>
      </div>
    </nuxt-link>
  </div>
</template>

<script setup>
  defineProps({
    /**
     *
     */
    img: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    code: {
      type: String,
      required: true,
    },
  });
</script>
