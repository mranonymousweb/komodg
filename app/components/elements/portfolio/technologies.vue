<template>
  <div class="flex flex-col gap-2">
    <p class="text-16 font-semibold text-dark-gray">
      <span>{{ title }}</span>
    </p>

    <div>
      <base-grid
        cols="1"
        class="background-card mt-4 grid grid-cols-3 gap-x-[2rem]"
      >
        <div
          v-for="(tech, index) in technologies"
          :key="index"
          class="flex h-16 w-16 flex-col items-center justify-between rounded-8 bg-white p-1"
        >
          <base-img
            v-if="tech.icon"
            class="mx-auto"
            width="27px"
            height="27px"
            :src="tech.icon"
            :alt="tech.name || 'Technology Icon'"
          />

          <p v-if="tech.name" class="text-14 text-dark-gray">
            {{ tech.name }}
          </p>

          <p v-else class="text-14 text-dark-gray" />
        </div>
      </base-grid>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    title: {
      type: String,
      default: "تکنولوژی‌ها",
    },
    technologies: {
      type: Array,
      default: () => [],
    },
  });
</script>
