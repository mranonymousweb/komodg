<!-- eslint-disable vue/no-mutating-props -->
<template>
  <v-card title="Viana" flat>
    <v-data-table
      :headers="myHeaders"
      :items="filtered"
      :page="vModel % 10 != 0 ? vModel % 10 : 10"
      :items-per-page="100"
      hide-default-footer
    >
      <template #headers>
        <tr>
          <th v-for="header in myHeaders" :key="header" class="border-0">
            <v-text-field
              v-model="search[header.value]"
              density="compact"
              hide-details
              :placeholder="'Search ' + header.title"
              variant="solo"
              flat
              bg-color="purple-lighten-5"
              rounded
              class="primary-outlined-btn"
            />
          </th>
        </tr>
        <v-data-table-headers />
      </template>
      <template #footer />
    </v-data-table>
    <v-pagination v-model="vModel" :length="pageLength" />
  </v-card>
</template>

<script>
  import { autoModel } from "@/mixins/auto-model";

  export default {
    mixins: [autoModel()],
    props: {
      pageLength: {
        type: Number,
        default: 1,
      },

      myHeaders: {
        type: Array,
        default: () => [],
      },

      search: {
        type: Object,
        default: () => ({}),
      },

      filtered: {
        type: Array,
        required: true,
      },
    },

    emits: ["update:pageValue"],
    data() {
      return {
        page: 1,
      };
    },

    computed: {
      vModelPageValue: {
        get() {
          return this.pageValue;
        },

        set(value) {
          this.$emit("update:pageValue", value);
        },
      },
    },
  };
</script>
