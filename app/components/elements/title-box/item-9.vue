<template>
  <div
    :class="[
      contentClass,
      { 'flex items-center justify-between': isBtn },
      inverted && 'flex-row-reverse',
    ]"
  >
    <slot :name="title">
      <span>{{ title }}</span>
    </slot>

    <base-btn
      v-if="isBtn"
      :variant="variant"
      :color="color"
      :class="btnClass"
      v-bind="btnBind"
      :fit="fitBtn"
      @click="clickBtn"
    >
      <slot name="icon">
        <nuxt-icon :name="icon" v-bind="iconBind" :class="iconClass" />
      </slot>
    </base-btn>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  const emit = defineEmits(["clickBtn"]);

  const props = defineProps({
    title: {
      type: String,
      default: "عنوان شما",
    },
    icon: {
      type: String,
      default: "mdi:trash-can-outline",
    },
    isBtn: {
      type: Boolean,
      default: false,
    },
    variant: {
      type: String,
      default: "text",
    },
    color: {
      type: String,
      default: "dark-gray",
    },
    btnClass: {
      type: String,
      default: "!p-0 mb-1",
    },
    iconClass: {
      type: String,
      default: "text-24",
    },
    class: {
      type: String,
      default: "",
    },
    btnBind: {
      type: Object,
      default: () => ({}),
    },
    iconBind: {
      type: Object,
      default: () => ({}),
    },
    fitBtn: {
      type: Boolean,
      default: true,
    },
    /**
     * reverse the text and icon position : flex-row-reverse
     */
    inverted: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////
  const contentClass = computed(() =>
    twMerge(
      "font-bold text-14/21 text-dark-gray pb-1 border-b-[1px] mb-4 border-light-gray",
      props.class,
    ),
  );

  ///// functions /////
  const clickBtn = () => {
    emit("clickBtn");
  };

  ///// watchers /////

  ///// lifecycle /////
</script>
