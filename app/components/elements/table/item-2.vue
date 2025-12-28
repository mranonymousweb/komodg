<template>
  <div>
    <table class="rtl w-full text-center">
      <thead>
        <tr>
          <template v-for="column in headers" :key="column.title">
            <th :class="thStyleComputed">
              <span class="text-16 font-extrabold text-dark-gray">
                {{ column.title }}
              </span>
            </th>
          </template>
        </tr>
      </thead>
      <tbody :class="tbodyStyleComputed">
        <tr v-for="(item, index) in items" :key="item.id || index">
          <td v-for="(header, i) in headers" :key="i" :class="tdStyleComputed">
            <slot :name="header?.value.replaceAll('.', '-')" :row="item">
              <status-btn
                v-if="header.component == 'status-btn'"
                :item="item"
                v-bind="header.attributes"
                @afterChangeStatus="$emit('afterChangeStatus', $event)"
              />

              <component
                v-else
                :is="header.component ?? 'span'"
                v-bind="header.attributes"
                :color="getColor(item, header)"
              >
                {{
                  getValue(item, header, i, index + (page - 1) * itemsPerPage)
                }}
              </component>
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
  import { table } from "@/mixins/table";

  export default {
    mixins: [table],
    props: {
      /**
       * header values of table
       */
      headers: {
        type: Array,
        required: true,
      },

      /**
       * items of rows and columns in table
       */
      items: {
        type: Array,
        required: true,
      },

      /**
       * set style for td tag table data
       */
      tdStyle: {
        type: String,
        default: "",
      },

      /**
       * set style for td tag table header
       */
      thStyle: {
        type: String,
        default: "",
      },

      /**
       * set the styles for tbody
       */
      tbodyStyle: {
        type: String,
        default: "",
      },
    },

    emits: ["afterChangeStatus"],

    computed: {
      tdStyleComputed() {
        return twMerge("pb-5 pr-4 text-dark-gray", this.tdStyle);
      },

      thStyleComputed() {
        return twMerge("pb-5 pr-4 text-dark-gray", this.thStyle);
      },

      tbodyStyleComputed() {
        return twMerge("text-dark-gray", this.tbodyStyle);
      },
    },
  };
</script>
