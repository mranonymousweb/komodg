<template>
  <div
    class="user-dashboard-panle flex cursor-pointer items-center justify-start rounded-12 px-6 py-3 md:px-4"
    :class="(activeItem && 'bg-primary') || bgColor"
  >
    <component
      :is="url ? nuxtLink : 'span'"
      :to="url"
      class="flex items-center justify-start gap-5"
    >
      <span class="">
        <nuxt-img
          :src="img"
          width="20px"
          :class="activeItem && 'white-image'"
        />
      </span>
      <span class="text-14 font-light" :class="activeItem && 'text-white'">
        {{ title }}
      </span>
    </component>

    <!-- <base-col v-if="children?.length > 0" cols="3" class="text-left">
      <nuxt-icon small color="var(--dark-gray)">
        {{ showChildren ? " mdi-chevron-down " : "mdi-chevron-left" }}
      </nuxt-icon>
    </base-col> -->
    <base-col v-if="showChildren" cols="12">
      <nuxt-link
        v-for="(child, index) in children"
        :key="index"
        class="expand-width mt-4 flex items-center justify-start pr-7"
        :class="activeItem ? 'text-white' : 'text-secondary'"
        :to="child?.url"
      >
        <!-- @click="childClicked(child)" -->
        <span class="custom-child-style ml-2" />
        <p class="text-no-wrap pr-2 text-14 font-bold">{{ child.title }}</p>
      </nuxt-link>
    </base-col>
  </div>
</template>

<script setup>
  const showChildren = defineModel({
    type: Boolean,
    default: false,
  });

  const props = defineProps({
    title: {
      type: String,
      required: true,
    },
    img: {
      type: String,
      required: true,
    },
    url: {
      type: String,
      default: "/",
    },
    children: {
      type: Array,
      default: () => [],
    },
    /**
     * background color of box
     */
    bgColor: {
      type: String,
      default: "bg-transparent",
    },
  });

  const nuxtLink = resolveComponent("nuxt-link");

  const route = useRoute();
  const activeItem = computed(() => route.path == props.url);
</script>

<style scoped lang="scss">
  .user-dashboard-panle {
    &:hover {
      transition: all 0.2s !important;
    }
    &:active {
      transform: scale(0.95);
    }
    .white-image {
      filter: invert(1) brightness(2) !important;
    }
    .custom-child-style {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--gray);
    }
    .select-item {
      position: relative;
    }

    .select-item::before {
      content: "";
      position: absolute;
      top: 15px;
      bottom: 0;
      right: -3px;
      border-top-left-radius: 4px;
      border-bottom-left-radius: 4px;
      transform: translateX(-50%);
      background-color: var(--secondary);
      color: var(--secondary);
      width: 6px;
      height: 32px;
      display: none;
    }

    @media (min-width: 960px) {
      .select-item::before {
        display: block;
      }
    }
  }
</style>
