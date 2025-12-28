<template>
  <div id="gi-spt-nav-info" class="tab-single-pane">
    <div class="gi-single-pro-tab-moreinfo">
      <div
        v-if="!!desc"
        class="font-Poppins mb-[16px] text-[14px] font-normal leading-[28px] text-[#777]"
        v-html="desc"
      />
      <ul v-if="items.length" class="list-inside pl-[24px]">
        <li
          v-for="(item, index) in items"
          :key="index"
          class="mb-[4px] list-disc text-[15px] leading-[1.6] tracking-[0.02rem] text-[#777] max-[575px]:mb-[10px]"
        >
          <span
            class="inline-block text-[15px] font-bold tracking-[0.02rem] text-[#4b5966] max-[575px]:w-full"
          >
            {{ item?.property }}:
          </span>
          {{ item?.value }}
        </li>
      </ul>
      <base-no-item v-else />
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    desc: {
      type: String,
      default: "",
    },
    items: {
      type: Array,
      default: () => [],
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
