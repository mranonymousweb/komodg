<template>
  <div>
    <div :class="labelClass">
      {{ label }}
      <span v-if="$attrs.required" class="text-error">*</span>
    </div>
    <v-text-field
      v-model="tag"
      :bg-color="
        !noBackground ? ($attrs.disabled ? 'grey' : backgroundColor) : undefined
      "
      hide-details="auto"
      flat
      solo
      class="rounded-lg"
      v-bind="$attrs"
      persistent-hint
      dense
      append-icon="mdi-plus"
      label=""
      @click:append="addTag"
      @keyup.enter="addTag"
    />

    <div class="flex flex-wrap">
      <div
        v-for="(item, i) in vModel"
        :key="'tag' + i"
        class="grey lighten-2 m-1 flex rounded p-1"
      >
        {{ item }}
        <nuxt-icon small class="mr-1" @click="removeTag(item)">
          mdi-close
        </nuxt-icon>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    props: {
      modelValue: {
        type: Array,
        required: true,
      },

      label: {
        type: String,
        default: "",
      },

      noBackground: {
        type: Boolean,
        default: false,
      },

      backgroundColor: {
        type: String,
        default: "grey lighten-2",
      },

      labelClass: {
        type: String,
        default: "text-dark-gray text-right",
      },
    },

    emits: ["update:modelValue"],

    data() {
      return {
        tag: "",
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

    methods: {
      removeTag(item) {
        const minus = this.vModel.indexOf(item);
        this.vModel.splice(minus, 1);
      },

      addTag() {
        if (this.tag != undefined && this.tag != "") {
          this.vModel.push(this.tag);
          this.tag = "";
        }
      },
    },
  };
</script>

<style scoped lang="scss"></style>
