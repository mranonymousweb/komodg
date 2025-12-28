<template>
  <base-card outlined class="mt-2">
    <base-card-text>
      <base-row>
        <base-col
          v-for="(header, i) in filteredHeaders"
          :key="'product' + index + i"
          cols="auto"
          v-bind="cols"
        >
          <small class="mb-1 block">
            {{ header.text }}
          </small>
          <base-dynamic-value
            :header="header"
            :item="item"
            :itemIdx="itemIdx"
            :columnIdx="i"
            tag="b"
            class="black--text"
          />
        </base-col>
      </base-row>
    </base-card-text>
    <base-card-actions class="light-gray-bg card-actions p-0">
      <slot name="buttons" />
    </base-card-actions>
  </base-card>
</template>

<script>
  export default {
    props: {
      item: {
        type: Object,
        default: () => ({}),
      },

      headers: {
        type: Array,
        default: () => [],
      },

      index: {
        type: [Number, String],
        default: () => Math.ceil(Math.random() * 100),
      },

      itemIdx: {
        type: Number,
        default: 0,
      },

      cols: {
        type: Object,
        default: () => ({
          xs: "auto",
        }),
      },
    },

    computed: {
      filteredHeaders() {
        return this.headers.filter((header) => !header.hidden);
      },
    },
  };
</script>

<style lang="scss">
  .card-actions {
    min-height: unset !important;
  }
</style>
