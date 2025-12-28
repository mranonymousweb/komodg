<template>
  <component v-if="!header.hidden" :is="tag" v-bind="header">
    <!-- 
        we have slot for each item column value item...

        @example: if you have a column with value 'user.full_name' then you have 'user-full_name' slot name 
        which can be used like <template #user-full_name="{ row }">{{ row }}</template>
    -->
    <slot :name="header?.value.replaceAll('.', '-')" :row="item">
      <!-- <v-edit-dialog :return-value.sync="item[header.value]" @save="save">
        <template v-slot:input>
          <v-text-field
            :value="item[header.value]"
            label="Edit"
            single-line
            counter
          ></v-text-field>
          <base-btn> ثبت </base-btn>
        </template>

        <component
          :is="header.component ?? 'span'"
          v-bind="header.attrs"
          v-on="header.on"
          :color="getColor(item, header)"
        >
          {{ getValue(item, header, i, index + (page - 1) * itemsPerPage) }}
        </component>
      </v-edit-dialog> -->

      <component
        :is="header.component ?? 'span'"
        :item="item"
        v-bind="header.attrs"
        :color="getColor(item, header)"
      >
        <div v-html="getValue(item, header, columnIdx, idx)" />
      </component>
    </slot>
  </component>
</template>

<script>
  import { table } from "@/mixins/table";

  export default {
    mixins: [table],
    props: {
      /**
       * headers Object walkthrough
       * @typedef Header
       *
       * @property {string} text                  - table heading text
       * @property {string} align                 - table heading alignment
       * @property {string} value                 - pick value from main object which is passed through data table (accept dotted values like 'user.full_name')
       * @property {Function} [conditionalValue]  - (optional) pick value from defined condition inside parent component
       * @property {string} [type]                - (optional) defines some custom changes on text (see 'getValueFromType' function)
       * @property {string} [dateFormat]          - (optional) define moment format if it is needed
       * @property {string} [postfix]             - (optional) add a postfix text after the value text
       * @property {boolean} [hidden]             - (optional) wether if the header is hidden
       *
       * @property {string} [component]           - (optional) define render component inside data table
       * @property {Object<any>} [attrs]          - (optional) render component attrs
       *
       */

      /**
       * @property {Object<Header>} header
       */
      item: {
        type: Object,
        default: () => ({}),
      },

      header: {
        type: Object,
        default: () => ({}),
      },

      columnIdx: {
        type: Number,
        default: 0,
      },

      page: {
        type: Number,
        default: 1,
      },

      itemIdx: {
        type: Number,
        default: 1,
      },

      itemsPerPage: {
        type: Number,
        default: 0,
      },

      tag: {
        type: String,
        default: "span",
      },
    },

    computed: {
      idx() {
        return this.itemIdx + (this.page - 1) * this.itemsPerPage;
      },
    },
  };
</script>
