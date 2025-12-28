<template>
  <div id="gi-spt-nav-details" class="tab-single-pane">
    <div class="gi-single-pro-tab-desc">
      <div
        class="font-Poppins mb-[15px] text-[14px] font-normal leading-[28px] tracking-[0] text-[#777]"
        v-html="desc"
      />
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    /**
     *
     */
    desc: {
      type: String,
      default: "",
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
