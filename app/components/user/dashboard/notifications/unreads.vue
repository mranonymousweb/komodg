<template>
  <div
    class="dashboard-notif-all rounded-bottom overflow-visible pb-14 md:pb-0"
  >
    <div v-if="loading && !items?.length">
      <base-skeleton
        v-for="i in Array(3)"
        :key="i"
        width="100%"
        height="80px"
        class="mb-4 !rounded-12"
      />
    </div>
    <div v-else-if="items?.length">
      <elements-text-box-item-5
        v-for="item in items"
        :key="item.title"
        :title="item.data?.title"
        :subTitle="item.data?.desc"
        titleClass="font-normal text-16 text-dark-gray"
        :subTitleClass="[
          'font-normal',
          'text-16',
          'text-dark-gray',
          'one-leading-text',
        ]"
        isNoGutters
        contentClass="background rounded-16 px-5 md:px-12 pt-8 pb-6 mb-5 w-full !border-primary !border-2"
      />
    </div>
    <base-no-item v-else />
  </div>
</template>

<script setup>
  defineProps({
    /**
     * items for unread list
     */
    items: {
      type: [Array, Object],
      required: true,
    },
    /**
     * loading status for unread list
     */
    loading: {
      type: Boolean,
      default: true,
    },
  });
</script>

<style lang="scss">
  .dashboard-notif-all {
    .background {
      background: linear-gradient(
        88.95deg,
        rgba(241, 245, 252, 0.7) 0.74%,
        rgba(241, 245, 252, 0.4) 98.82%
      );

      @apply glass border-transparent outline-none;
      box-shadow: 0px 20px 40px 0px #0000001a;
    }
  }
</style>
