<template>
  <nav aria-label="breadcrumb">
    <ol class="flex items-center">
      <li
        v-for="(breadcrumb, index) in breadcrumbs"
        :key="index"
        class="flex items-center"
      >
        <nuxt-link
          v-if="breadcrumb.to"
          :to="breadcrumb.to"
          prefetch-on="interaction"
        >
          <p class="text-11 text-dark-gray">
            {{ breadcrumb.title }}
          </p>
        </nuxt-link>

        <slot v-else :item="breadcrumb" :index="index">
          <span class="text-11 text-dark-gray">
            {{ breadcrumb.title }}
          </span>
        </slot>

        <span
          v-if="index < breadcrumbs.length - 1"
          class="mx-2 text-10 text-gray-400"
        >
          >
        </span>
      </li>
    </ol>
  </nav>
</template>

<script setup>
  defineProps({
    breadcrumbs: {
      type: Array,
      default: () => [],
    },
  });
</script>
