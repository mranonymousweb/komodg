<template>
  <div class="mt-4 flex flex-col space-y-4 overflow-auto">
    <div>
      <form-text-field
        v-model="searched"
        rounded="12px"
        variant="outlined"
        placeholder=""
        class="form"
        height="48px"
        appendIcon="mdi:magnify"
        iconClass="!text-26 !text-light-gray"
        hideDetails
        backgroundColor="!bg-transparent"
        focus
      />
    </div>
    <div
      v-if="finalItems?.length"
      class="scrollbar h-full flex-1 grow space-y-[29px] overflow-auto"
    >
      <form-radio
        v-for="(item, index) in finalItems"
        :key="index"
        v-model="vModel"
        :value="item"
        :label="getTitle(item)"
        @click.stop="vModel = item"
      />
    </div>
    <div v-else class="text-14/20 text-dark-gray"> موردی یافت نشد. </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////
  const searched = defineModel("searched", {
    type: String,
    default: "",
  });

  const vModel = defineModel({
    type: [String, Object],
    default: {},
  });

  ///// props/emits /////
  const props = defineProps({
    /**
     *
     */
    items: {
      type: [Array, Object],
      default: () => ({}),
    },
    /**
     *
     */
    itemKey: {
      type: String,
      default: "",
    },
    itemTitle: {
      type: String,
      default: "",
    },
    /**
     *
     */
    formatMinMax: {
      type: String,
      default: "",
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  const formatText = (item) => {
    if (!item) return "";

    if (props.formatMinMax) {
      if (!item.max) {
        return `بیشتر از ${item.min} ${props.formatMinMax}`;
      } else if (!item.min) {
        return `کمتر از ${item.max} ${props.formatMinMax}`;
      } else {
        return `از ${item.min} تا ${item.max} ${props.formatMinMax}`;
      }
    } else {
      return getTitle(item) || "";
    }
  };

  const finalItems = computed(() =>
    searched.value
      ? props.items.filter((item) => formatText(item).includes(searched.value))
      : props.formatMinMax
        ? props.items?.map((item) => formatText(item))
        : props.items,
  );

  ///// functions /////
  const getTitle = (item) => (props.itemTitle ? item[props.itemTitle] : item);

  ///// watchers /////

  ///// lifecycle /////
</script>

<style lang="scss">
  .box-32 {
    .form {
      .form-text-field-input {
        @apply border border-dark-gray bg-transparent;
      }
    }
    .scroll::-webkit-scrollbar {
      height: 2px !important;
      width: 10px !important;
    }
  }
</style>
