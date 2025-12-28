<template>
  <div
    class="gi-pro-variation-inner gi-pro-variation-size mb-[15px] mt-8 flex flex-col text-[16px] font-semibold text-[#4b5966]"
  >
    <span
      class="font-Poppins mb-[10px] block text-[15px] font-medium uppercase leading-[1.1] tracking-[0.04rem] text-[#202020]"
      >{{ title }}</span
    >
    <div class="gi-pro-variation-content">
      <ul class="flex flex-wrap gap-2">
        <li
          v-for="(item, index) in items"
          :key="index"
          class="flex h-[22px] cursor-pointer items-center justify-center rounded-[5px] border-[1px] border-solid border-[#eee] px-[10px] py-[5px] text-[12px] font-normal leading-[22px] transition-all duration-[0.3s] ease-in-out"
          :class="
            getItem(vModel, itemKey) === getItem(item, itemKey) && 'active'
          "
          @click="() => setModel(item, itemKey)"
        >
          <span> {{ getItem(item, itemKey) }} </span>
        </li>
      </ul>
    </div>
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
  const emit = defineEmits(["clickTab"]);

  defineProps({
    items: {
      type: Array,
      default: () => [],
    },
    itemKey: {
      type: String,
      default: "",
    },
    /**
     *
     */
    title: {
      type: String,
      default: "",
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const getItem = (item, key) => (key ? item?.[key] : item);

  const setModel = (item) => {
    vModel.value = item;
    emit("clickTab", item);
  };

  ///// watchers /////

  ///// lifecycle /////
</script>
