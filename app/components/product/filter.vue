<template>
  <div
    class="mx-auto flex flex-wrap items-center justify-between min-[1200px]:max-w-[1140px] min-[1400px]:max-w-[1320px] min-[1600px]:max-w-[1600px]"
  >
    <div
      class="filter-sidebar-overlay fixed left-0 left-[0] top-0 top-[0] z-[1000] z-[16] h-screen w-full bg-[#00000080]"
      :class="isShowFilter ? 'block' : 'hidden'"
      @click="isShowFilter = false"
    />
    <div
      class="gi-shop-sidebar gi-filter-sidebar fixed left-0 left-[0] top-0 top-[0] z-[1000] z-[16] h-screen w-[300px] overflow-auto bg-[#fff] p-[0] transition-all duration-[0.3s] ease-in-out"
      :class="isShowFilter ? 'translate-x-0' : 'translate-x-[-100%]'"
    >
      <div
        class="sidebar-filter-title flex flex-row items-center justify-between bg-[#f8f8fb] p-[15px]"
      >
        <h5
          class="font-manrope m-[0] text-[20px] font-bold leading-[1.2] tracking-[0.01rem]"
        >
          فیلترها
        </h5>
        <base-btn
          class="filter-close ml-[15px] !min-h-0 !p-0 text-[24px] leading-[1] text-[#ff8585]"
          variant="text"
          @click="isShowFilter = !isShowFilter"
        >
          ×
        </base-btn>
      </div>
      <div id="shop_sidebar">
        <div
          class="gi-sidebar-wrap space-y-8 rounded-[5px] border-[1px] border-solid border-[#eee] p-[15px]"
        >
          <!-- Sidebar tags -->
          <elements-box-item-44
            v-model="vModel.tag"
            :items="tagsItems"
            title="برچسب ها"
            isTag
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////
  const vModel = defineModel({
    type: Object,
    default: () => {},
  });

  ///// props/emits /////

  ///// refs /////

  const isShowFilter = ref(false);

  const tagsItems = ref([
    "برچسب 1",
    "برچسب 12",
    "برچسب 123",
    "برچسب 1323",
    "برچسب 1wf",
    "برچسsdfب 1",
    "برچسerب 1",
    "برچسfsdب 1",
    "بر33چسب 1",
  ]);

  ///// composables/stores /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
