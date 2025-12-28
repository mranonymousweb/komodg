<template>
  <div id="gi-spt-nav-review" class="tab-single-pane">
    <div v-if="loadingReview" class="space-y-3">
      <base-skeleton
        v-for="i in 3"
        :key="i"
        height="50px"
        class="flex-1 !rounded-12"
      />
    </div>
    <div v-else-if="reviews.length" class="flex w-full flex-col flex-wrap">
      <template v-for="(item, index) in reviews" :key="index">
        <elements-image-box-item-34 :review="item" :hasTitle="hasTitle" />
      </template>
    </div>
    <base-no-item v-else />
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    reviews: {
      type: Array,
      default: () => [],
    },
    loadingReview: {
      type: Boolean,
      default: false,
    },
    hasTitle: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
