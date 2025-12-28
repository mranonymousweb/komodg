<template>
  <div class="flex flex-col justify-between xs:flex-row">
    <template v-if="loading">
      <base-skeleton
        v-for="i in 4"
        :key="i"
        width="20%"
        height="20px"
        class="ml-5 rounded-12"
      />
    </template>
    <form-radio-group
      v-else-if="sendTypes?.length"
      :modelValue="vModel.id"
      :row="$display.xsOnly ? false : true"
    >
      <form-radio
        v-for="(item, index) in sendTypes"
        :key="item.id ?? index"
        :modelValue="vModel.id"
        :value="item?.id ?? 0"
        :label="item?.title"
        color="light-green"
        name="sendType"
        size="sm"
        @click="setValue(item.id, item?.default_price)"
      />
    </form-radio-group>
    <base-no-items v-else />
  </div>
</template>

<script setup>
  const vModel = defineModel({
    type: Object,
    default: () => ({}),
  });

  defineProps({
    sendTypes: {
      type: Array,
      required: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const setValue = (id, value) => {
    vModel.value = { id, value };
  };
</script>

<style scoped lang="scss">
  .v-input--radio-group--row .v-input--radio-group__input {
    display: flex;
    justify-content: space-between;
  }
</style>
