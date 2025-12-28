<template>
  <base-nested-menu
    v-model="selectedValue"
    :items="items"
    itemText="title"
    itemValue="value"
    itemChildren="children"
    itemTo="to"
  >
    <template #activator>
      <component
        :is="items.length ? 'div' : nuxtLink"
        class="flex flex-col items-center text-center"
        :to="url"
      >
        <img
          :src="src"
          alt="category"
          class="w-50 my-[10px] block h-[50px] w-[50px]"
        />
        <h4
          class="gi-cat-title m-[0] text-[15px] font-semibold leading-[22px] text-[#4b5966]"
        >
          {{ title }}
        </h4>
      </component>
    </template>
  </base-nested-menu>
</template>

<script setup>
  defineProps({
    title: {
      type: String,
      default: "",
    },

    src: {
      type: String,
      default: "",
    },

    url: {
      type: String,
      default: "#",
    },

    items: {
      type: Array,
      default: () => [],
    },
  });

  const nuxtLink = resolveComponent("nuxt-link");

  const selectedValue = ref(null);
</script>
