<template>
  <base-skeleton
    v-if="loading"
    width="100%"
    :height="height"
    contentClass="rounded-16"
  />

  <div v-else>
    <div :class="mergedTabsBorderColor">
      <div
        role="tablist"
        class="scrollbar-hide tabs flex flex-nowrap overflow-x-auto !overflow-y-hidden"
        :class="tabsClass"
      >
        <div
          class="flex min-h-[40px] flex-1 items-center gap-4 sm:px-0 md:mx-0 md:min-h-[43px] md:gap-6 lg:justify-start"
          :class="mergedTabsContainerClass"
        >
          <a
            v-for="(tab, index) in tabs"
            :key="index"
            role="tab"
            class="min-w-max cursor-pointer text-12 md:text-14"
            :class="model === tab?.key && mergedActiveClass"
            @click="() => setModelAndEmit(tab)"
          >
            <slot name="tabs" :tab="tab">
              {{ tab?.title || "" }}
            </slot>
          </a>
        </div>
        <div>
          <slot name="buttons" />
        </div>
      </div>
    </div>

    <div class="mx-6 flex items-center gap-4">
      <slot name="buttonsResponsive" />
    </div>

    <div
      v-for="(tab, index) in tabs"
      :key="index"
      :class="model === tab?.key && contentClass"
    >
      <slot v-if="model === tab?.key" name="content" :tab="tab" />
    </div>
  </div>
</template>

<script setup>
  import { colors } from "@/constants/colors";

  ///// imports /////

  ///// page meta /////

  const model = defineModel({
    type: String,
    required: true,
  });

  ///// props/emits /////
  const emit = defineEmits(["tabClicked"]);

  const props = defineProps({
    tabs: {
      type: [Array, Object],
      required: true,
    },

    loading: {
      type: Boolean,
      default: false,
    },

    activeClass: {
      type: String,
      default: "",
    },
    activeColor: {
      type: String,
      default: colors.primary,
    },
    tabsClass: {
      type: String,
      default: "",
    },

    tabsContainerClass: {
      type: String,
      default: "",
    },
    contentClass: {
      type: String,
      default: "",
    },
    tabsBorderColor: {
      type: String,
      default: colors.primary,
    },
    height: {
      type: String,
      default: "",
    },
  });
  ///// refs /////

  ///// composables/stores /////

  ///// computed /////
  const mergedActiveClass = computed(() => {
    return twMerge("tab-active transition-all duration-300", props.activeClass);
  });

  const mergedTabsContainerClass = computed(() => {
    return twMerge("border-b-4 border-b-gray-200", props.tabsContainerClass);
  });

  const mergedTabsBorderColor = computed(() => {
    return twMerge(" ", props.tabsBorderColor);
  });

  const activeColor = computed(() => props.activeColor);

  ///// watchers /////

  ///// functions /////
  const setModelAndEmit = (tab) => {
    model.value = tab?.key;
    emit("tabClicked", tab);
  };

  ///// lifecycle /////
  onMounted(() => {
    if (props.tabs?.length > 0) {
      model.value = props.tabs[0]?.key;
    }
  });
</script>

<style scoped lang="scss">
  @use "@/assets/css/global.scss";
  .tab-active {
    position: relative;
    color: v-bind(activeColor) !important;

    &::after {
      content: "";
      position: absolute;
      border-bottom: 4px solid v-bind(activeColor) !important;
      left: 0;
      right: 0;
      border-radius: 10px;
      bottom: -17px;
    }
  }
</style>
