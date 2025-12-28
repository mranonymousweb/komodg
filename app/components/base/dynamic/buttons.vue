<template>
  <span v-for="(button, i) in buttons" :key="`btn-table-${i}`">
    <template v-if="typeof button.if == 'function' ? button.if(item) : true">
      <component
        v-if="button.component"
        :is="button.component"
        :button="button"
      />
      <base-btn
        v-else-if="button.type == 'edit'"
        v-tooltip:bottom="'ویرایش'"
        v-bind="button.attrs || {}"
        icon
        size="x-small"
        elevation="0"
        color="primary"
        class="rounded"
        @click="
          typeof button.click == 'function' ? button.click(item) : undefined
        "
      >
        <nuxt-icon dark>mdi-pen</nuxt-icon>
        <div v-if="button.title">{{ button.title }}</div>
      </base-btn>
      <base-btn
        v-else-if="button.type == 'delete'"
        v-tooltip:bottom="'حذف'"
        v-bind="button.attrs || {}"
        icon
        size="x-small"
        elevation="0"
        color="error"
        class="m-1 rounded"
        @click="
          typeof button.click == 'function' ? button.click(item) : undefined
        "
      >
        <nuxt-icon dark>mdi-delete-outline</nuxt-icon>
        <div v-if="button.title">{{ button.title }}</div>
      </base-btn>
      <base-btn
        v-else
        v-tooltip:bottom="button.tooltip || undefined"
        v-bind="button.attrs || {}"
        size="x-small"
        elevation="0"
        color="primary"
        class="m-1 rounded"
        :to="button.to || undefined"
        @click="
          typeof button.click == 'function' ? button.click(item) : undefined
        "
      >
        <nuxt-icon v-if="button.icon">{{ button.icon }}</nuxt-icon>
        <div v-if="button.title">{{ button.title }}</div>
      </base-btn>
    </template>
  </span>
</template>

<script setup>
  defineProps({
    item: {
      type: Object,
      required: true,
    },
    /**
     * @typedef Button
     *
     * @property {string} icon          - table heading text
     * @property {Function} click       - table heading alignment
     * @property {string} [type]        - type of button (we just have 'edit' or 'delete')
     * @property {string} [component]        - external component
     * @property {string} [title]       - pick value from main object which is passed through data table (accept dotted values like 'user.full_name')
     * @property {string} [tooltip]     - button tooltip
     * @property {Function} [if]        - conditional on rendering button
     *
     * @property {Object<any>} [attrs]  - render component attrs
     *
     */

    /**
     * @property {Array<Button>} buttons
     */
    buttons: {
      type: Array,
      default: () => [],
    },
  });
</script>
