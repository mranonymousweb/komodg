<template>
  <div
    class="relative flex justify-between rounded-12 border border-solid border-primary bg-white"
  >
    <div
      v-for="(item, index) in items"
      :key="index"
      class="flex w-fit grow cursor-pointer items-center justify-center p-[11px] text-12/24 text-dark-gray transition-all duration-300 lg:text-16/24"
      :class="[
        vModel === (titleKey ? item[titleKey] : item)
          ? 'bg-primary text-white'
          : 'bg-white text-dark-gray',
        ,
        index == 0 && 'rounded-s-12',
      ]"
      @click="vModel = titleKey ? item[titleKey] : item"
    >
      <slot :item="item" :index="index">
        {{ titleKey ? item[titleKey] : item }}
      </slot>
    </div>
    <div ref="moreRef" class="m-auto rounded-e-12">
      <base-btn
        v-if="more?.length"
        variant="text"
        class="m-auto flex items-center justify-center bg-transparent p-[11px] md:px-7"
        @click="isShowMore = !isShowMore"
      >
        <nuxt-icon name="mdi:dots-horizontal" class="text-19 text-primary" />
      </base-btn>
      <transition
        enter-active-class="transition duration-100 ease-out"
        enter-from-class="transform scale-95 opacity-0"
        enter-to-class="transform scale-100 opacity-100"
        leave-active-class="transition duration-75 ease-in"
        leave-from-class="transform scale-100 opacity-100"
        leave-to-class="transform scale-95 opacity-0"
      >
        <div
          v-if="isShowMore"
          class="absolute left-0 top-full mx-1 mt-4 min-w-[200px] -translate-x-1/2 space-y-2 overflow-hidden rounded-12 bg-white p-4 text-16/24 text-dark-gray shadow-[0px_5px_30px_0px_#00000020] transition-all duration-500 ease-in-out"
        >
          <div
            v-for="(item, index) in more"
            :key="index"
            class="flex cursor-pointer items-center rounded-8 p-2 transition-all duration-300"
            :class="
              vModel === (titleKey ? item[titleKey] : item)
                ? 'bg-primary text-white'
                : 'bg-white text-dark-gray'
            "
            @click="vModel = titleKey ? item[titleKey] : item"
          >
            {{ titleKey ? item[titleKey] : item }}
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////
  import { useClickOutside } from "@/composables/click-outside";

  ///// page meta /////

  ///// v-models /////
  const vModel = defineModel({
    type: String,
    default: "",
  });

  ///// props/emits /////
  defineProps({
    /**
     *
     */
    items: {
      type: [Array, Object],
      default: () => [],
    },
    /**
     *
     */
    more: {
      type: [Array, Object],
      default: () => [],
    },
    /**
     *
     */
    titleKey: {
      type: String,
      default: "",
    },
  });

  ///// refs /////
  const isShowMore = ref(false);
  const moreRef = ref("");

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  useClickOutside(moreRef, () => (isShowMore.value = false));

  ///// watchers /////

  ///// lifecycle /////
</script>
