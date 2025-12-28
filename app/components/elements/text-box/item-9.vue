<template>
  <div :class="contentClassMerged">
    <span> {{ desc }} </span>
    <ul :class="ulClassMerged">
      <li v-for="(item, index) in items" :key="index">
        <slot :item="item" :index="index">
          <base-btn
            :variant="btnVariant"
            :color="btnColor"
            :class="[btnClassMerged, vModel == finalValue(item) && activeClass]"
            v-bind="btnBind"
            @click="vModel = finalValue(item)"
          >
            {{ finalValue(item) }}
          </base-btn>
        </slot>
      </li>
    </ul>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////
  const vModel = defineModel({
    type: String,
    default: "",
  });

  ///// props/emits /////
  const props = defineProps({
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
    itemKey: {
      type: String,
      default: "",
    },
    /**
     *
     */
    desc: {
      type: String,
      default: "مرتب‌سازی بر اساس:",
    },
    /**
     *
     */
    contentClass: {
      type: String,
      default: "",
    },
    /**
     *
     */
    ulClass: {
      type: String,
      default: "",
    },
    /**
     *
     */
    btnVariant: {
      type: String,
      default: "text",
    },
    /**
     *
     */
    btnClass: {
      type: String,
      default: "",
    },
    /**
     *
     */
    btnColor: {
      type: String,
      default: "text-dark-gray",
    },
    /**
     *
     */
    activeClass: {
      type: String,
      default: "font-bold",
    },
    /**
     *
     */
    btnBind: {
      type: [Object, Array],
      default: () => ({}),
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////
  const contentClassMerged = computed(() =>
    twMerge("flex gap-2 text-14/21 text-dark-gray", props.contentClass),
  );

  const ulClassMerged = computed(() =>
    twMerge("flex gap-[30px]", props.ulClass),
  );

  const btnClassMerged = computed(() =>
    twMerge(
      "text-14/21 text-dark-gray p-0 transition-all duration-100 ease-in-out !h-fit !min-h-0",
      props.btnClass,
    ),
  );

  ///// functions /////
  const finalValue = (item) => (props.itemKey ? item[props.itemKey] : item);

  ///// watchers /////

  ///// lifecycle /////
</script>
