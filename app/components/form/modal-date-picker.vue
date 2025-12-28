<template>
  <div class="form-inputs">
    <div v-if="label" :class="labelClass" :rules="rules" :required="required">
      {{ label }}
      <span class="text-error">*</span>
    </div>
    <div class="relative">
      <form-text-field
        id="custom-date-picker-input"
        v-model="formattedValue"
        height="48px"
        :rules="rules"
        :required="required"
        :density="density"
        :disabled="disabled"
        class="border-color text-field px-0"
        :variant="variant"
        :backgroundColor="backgroundColor"
      />
      <nuxt-icon
        name="mdi:calendar-month-outline"
        class="text-darl-gray absolute left-5 top-5 text-20"
      />
    </div>
    <date-picker
      v-model="model"
      format="YYYY-MM-DD"
      :display-format="displayFormat"
      :view="view"
      :min="min"
      :type="pickerType"
      :max="max"
      auto-submit
      :locale="locale"
      :custom-input="inputSelector"
    />
  </div>
</template>

<script setup>
  import datePicker from "vue3-persian-datetime-picker";
  import moment from "moment-jalaali";

  const model = defineModel([String, Number]);

  defineProps({
    locale: {
      type: String,
      default: "fa",
    },
    label: {
      type: String,
      default: "",
    },
    rules: {
      type: Array,
      default: () => [],
    },
    density: {
      type: String,
      default: "compact",
    },
    variant: {
      type: String,
      default: "filled",
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    min: {
      type: String,
      default: null,
    },
    max: {
      type: String,
      default: null,
    },
    view: {
      type: String,
      default: "year",
    },
    pickerType: {
      type: String,
      default: "date",
    },
    labelClass: {
      type: String,
      default: "",
    },
    backgroundColor: {
      type: String,
      default: "",
    },
    // postfix: {
    //   type: String,
    //   default: "",
    // },
  });

  const displayFormat = "dddd jDD jMMMM jYYYY";
  const inputSelector = "#custom-date-picker-input";

  const formattedValue = computed(() => {
    if (!model.value) return "";

    return moment(model.value, "YYYY-MM-DD").format("jYYYY/jMM/jDD");
  });
</script>
