<template>
  <div
    class="fixed bottom-0 z-10 flex w-full rounded-t-16 bg-primary text-white"
  >
    <nuxt-link
      v-for="(item, index) in navigation"
      :key="index"
      :to="resolveLink(item)"
      class="relative flex flex-1 flex-col items-center justify-center px-4 pb-4 pt-3"
    >
      <div
        v-if="item?.url == $route.path"
        class="absolute left-1/2 top-0 h-[8px] w-8 -translate-x-1/2 rounded-b-8 bg-white"
      />

      <nuxt-icon
        v-if="item.icon.startsWith('mdi') || item.icon.startsWith('base')"
        :name="item.icon"
        size="24"
      />
      <base-img
        v-else
        :src="item.icon"
        width="24px"
        height="24px"
        cover
        :aspect-ratio="1 / 1"
        class="rounded-full"
      />
      <span class="line-clamp-1 pt-[1px] text-center text-10 font-semibold">
        {{ item.title }}
      </span>
    </nuxt-link>
  </div>
</template>

<script setup>
  import { useUserStore } from "@/stores/user";

  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////

  defineProps({
    navigation: {
      type: Array,
      default: () => [],
    },
  });
  ///// refs /////
  const userStore = useUserStore();

  const resolveLink = (item) => {
    if (item.requiresAuth) {
      return userStore?.isLoggedIn ? item.protectedUrl : item.fallbackUrl;
    }

    return item.url;
  };

  ///// composables/stores /////

  ///// computed /////

  ///// watchers /////

  ///// functions /////

  ///// lifecycle /////
</script>

<style scoped lang="scss"></style>
