<template>
  <div
    class="tabs-item-1 relative z-1 overflow-visible border-soft-white px-5 md:h-fit md:h-full md:overflow-hidden md:rounded-b-[16px] md:border-2 md:border-white md:py-14"
  >
    <base-tab
      :tabs="items"
      tabsClass="w-full md:w-fit"
      contentClass="md:flex md:flex-col md:h-full md:overflow-y-auto"
      class="md:h-full"
      @tabClicked="tabClicked"
    >
      <template #tabs="{ tab }">
        <slot :name="tab?.key?.replaceAll('.', '-')" :row="tab">
          {{ tab?.title }}
        </slot>
      </template>
      <template #content="{ tab }">
        <component
          :is="tab.components"
          v-bind="tab.componentsAttrs"
          class="pt-10"
        />
      </template>
    </base-tab>
  </div>
</template>

<script setup>
  // import { table } from "@/mixins/table";

  const emit = defineEmits(["tabClicked"]);

  defineProps({
    items: {
      type: Object,
      required: true,
    },
  });

  const tabClicked = (tab) => {
    emit("tabClicked", tab);
  };
</script>

<style lang="scss">
  .tabs-item-1 {
    .v-tab {
      position: relative;
    }
    .v-slide-group__content:before {
      content: "";
      position: absolute;
      bottom: 0;
      right: 0;
      height: 3px;
      width: 100%;
      background-color: var(--soft-white);
    }
    .v-slide-group__content .v-tab__slider {
      color: white !important;
      border: 2px solid;
    }
    .v-tab--selected .v-tab__slider {
      border: 2px solid;
      @apply text-secondary;
    }
    .v-tab .base-btn__content {
      font-weight: 400 !important;
      @apply text-dark-gray;
    }
    .v-tab-item--selected .base-btn__content {
      font-weight: 700 !important;
      font-size: 16px;
      line-height: 24.8px;
      @apply text-secondary;
    }
  }

  @media (max-width: 600px) {
    .portfolio-tabs .v-tab--selected .base-btn__content {
      font-size: 14px;
    }
  }

  @media (min-width: 960px) {
    .tabs-item-1 {
      &::before {
        content: "";
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        background: linear-gradient(
          258.5deg,
          rgba(73, 138, 234, 0.3) 5.15%,
          rgba(98, 88, 203, 0.3) 58.88%
        );

        filter: blur(0px);
        z-index: -2;
      }
    }
  }
</style>
