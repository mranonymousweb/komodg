<template>
  <base-row v-if="loading" no-gutters class="custom-menu">
    <base-col
      v-for="(item, i) in 4"
      :key="i"
      cols="3"
      class="flex cursor-pointer flex-col items-center justify-center p-1"
    >
      <v-skeleton-loader width="20px" height="20px" size="20" />
      <v-skeleton-loader type="text" width="50px" class="mt-2" />
    </base-col>
  </base-row>
  <base-row v-else no-gutters class="custom-menu">
    <base-col
      v-for="(item, i) in items"
      :key="i"
      cols="3"
      class="flex cursor-pointer flex-col items-center justify-center p-1"
      @click="goTo(item)"
    >
      <span class="icon-width pt-1">
        <base-img :src="item?.icon" />
      </span>
      <p
        v-if="selectedUrl == item"
        class="text-no-wrap secondary-text font-size pt-1 text-12 font-semibold"
      >
        {{ item?.title }}
      </p>
    </base-col>
  </base-row>
</template>

<script>
  export default {
    props: {
      /**
       * the array for item
       */
      items: {
        type: Array,
        required: true,
      },

      /**
       * the skelete loader
       */
      loading: {
        type: Boolean,
        default: false,
      },

      selectedUrl: {
        type: String,
        default: "",
      },
    },

    emits: ["onMenuClick"],

    methods: {
      goTo(item) {
        this.$emit("onMenuClick", item);
      },
    },
  };
</script>

<style scoped lang="scss">
  .icon-width {
    width: 20px;
  }
  .custom-menu {
    position: fixed;
    right: 0;
    left: 0;
    bottom: 0;
    /* padding-bottom: env(safe-area-inset-bottom, 0.5rem); */
    padding-bottom: calc(env(safe-area-inset-bottom) / 2);
    z-index: 20;
    min-height: 53px;
    border-top: 2px solid white;
    background-color: var(--primary);
  }
  .font-size {
    font-size: 13px;
  }
</style>
