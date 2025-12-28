<template>
  <div class="form-inputs">
    <!-- TODO این فایل در تمام پروژه استفاده شده معلوم نیست که این کامنت ها باید حذف شود یا نه -->
    <!-- <div
      flat
      color="transparent"
      class="flex items-center multi-input-header z-20"
    >
      <div class="text-right flex flex-col justify-center">
        <h2 v-if="label" class="text-primary">
          {{ label }}
          <base-btn>{{ removeBtnText }}</base-btn>
          <span v-if="$attrs.required" class="error--text">*</span>
        </h2>

        <div v-if="subtitle" class="mt-2 text-primary">
          {{ subtitle }}
        </div>
        <form-input :model-value="vModel" v-bind="$attrs" />
      </div>
      
      <template v-if="vModel.length && isToggleOpen">
        <base-chip
          v-if="expand"
          class="m-2"
          color="black"
          text-color="white"
          @click="expand = !expand"
        >
          <nuxt-icon small>mdi-chevron-up</nuxt-icon>
          بستن
        </base-chip>
        <base-chip
          v-else
          class="m-2"
          color="success"
          text-color="white"
          @click="expand = !expand"
        >
          <nuxt-icon small>mdi-chevron-down</nuxt-icon>
          باز کردن
        </base-chip>
      </template>
    </div> -->
    <base-row v-show="expand" align="center" no-gutters>
      <base-col
        v-for="(item, i) in vModel"
        :key="i"
        class="mx-0 flex flex-col items-center gap-2 px-0 md:flex-row"
        v-bind="itemCols"
      >
        <form-base
          :model="item"
          :schema="schema"
          :row="rowAttribute"
          class="flex-1"
        />

        <div
          v-if="removeRecordActive"
          class="flex w-full items-center justify-center pt-2 text-center md:w-fit md:pt-0"
        >
          <base-btn
            v-if="vModel.length > 1"
            color="error"
            icon="mdi-trash-can-outline"
            variant="outlined"
            withFocus
            :iconAttrs="{ class: '!text-19' }"
            class="size-[40px] min-h-0 flex-1 hover:!text-white"
            @click="removeRecords(i)"
          />
        </div>
        <base-btn
          v-if="
            addRecordActive &&
            (!vModel || vModel.length < max) &&
            vModel?.length == i + 1
          "
          :icon="$display.mdAndUp && 'mdi-plus'"
          withFocus
          :iconAttrs="{ class: '!text-19' }"
          class="size-[40px] min-h-0 w-full md:w-[40px]"
          @click="addRecord"
        >
          <span v-if="$display.mdAndDown">
            {{ btnText }}
          </span>
        </base-btn>
        <div v-else class="size-[40px]" />
        <base-divider v-if="divider" class="m-1" />
      </base-col>
    </base-row>
  </div>
</template>

<script>
  export default {
    name: "VMultiInput",
    components: {},
    props: {
      modelValue: {
        type: Array,
        required: true,
      },
      // TODO این فایل در تمام پروژه استفاده شده معلوم نیست که این کامنت ها باید حذف شود یا نه

      // label: {
      //   type: String,
      //   default: "",
      // },

      divider: {
        type: Boolean,
        default: false,
      },

      itemCols: {
        type: Object,
        default: () => ({ cols: 12 }),
      },
      // TODO این فایل در تمام پروژه استفاده شده معلوم نیست که این کامنت ها باید حذف شود یا نه

      // subtitle: {
      //   type: String,
      //   default: null,
      // },

      addRecordActive: {
        type: Boolean,
        default: true,
      },

      removeRecordActive: {
        type: Boolean,
        default: true,
      },

      schema: {
        type: Object,
        required: true,
      },

      max: {
        type: Number,
        default: 1000,
      },

      initExpand: {
        type: Boolean,
        default: true,
      },

      // isToggleOpen: {
      //   type: Boolean,
      //   default: false,
      // },

      btnText: {
        type: String,
        default: "ایجاد مرحله جدید",
      },
    },

    emits: ["update:modelValue"],

    data() {
      return {
        expand: this.initExpand,
        rowAttribute: {
          justify: "start",
          align: "start",
          noGutters: true,
        },
      };
    },

    computed: {
      vModel: {
        get() {
          return this.modelValue;
        },

        set(value) {
          this.$emit("update:modelValue", value);
        },
      },
    },

    watch: {
      initExpand() {
        this.expand = this.initExpand;
      },

      vModel: {
        deep: true,
        handler() {
          if (this.validate) this.validate();
        },
      },
    },

    methods: {
      addRecord() {
        this.vModel.push(makeModel(this.schema));
        this.expand = true;
      },

      removeRecords(index) {
        this.vModel.splice(index, 1);
      },
    },
  };
</script>

<style scoped lang="scss">
  .multi-input {
    &-header {
      position: sticky;
      top: 4px;
      left: 0;
      right: 0;

      background-color: white;
    }
  }
  .base-btn {
    display: flex;
    flex-direction: column;
  }
</style>
