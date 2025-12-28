<template>
  <base-dialog v-model="vModel" :contentClass="contentClass">
    <base-card-title class="flex justify-between">
      <p class="font-extra-bold primary-text text-18">
        <slot> افزودن {{ label }} </slot>
      </p>

      <base-btn
        size="sm"
        icon="mdi-close"
        circle
        variant="text"
        @click="vModel = false"
      />
    </base-card-title>
    <base-card-text class="!p-0">
      <slot name="top" />

      <form-container ref="form" class="w-full">
        <form-base
          :model="model"
          :schema="schema"
          :col="{ cols: 12 }"
          :row="{ noGutters: true }"
        />
        <span class="flex w-full justify-end">
          <base-btn
            dark
            class="default-input white-text mt-2 bg-primary px-8"
            elevation="0"
            :loading="loading"
            :block="$display.xs"
            @click="submit()"
          >
            ثبت
          </base-btn>
        </span>
      </form-container>
    </base-card-text>
  </base-dialog>
</template>

<script setup>
  import { useServices } from "@/services";

  const vModel = defineModel({
    type: Boolean,
    required: true,
  });

  const emit = defineEmits(["onComplete"]);

  const props = defineProps({
    item: {
      type: [Object, null],
      default: null,
    },
    itemKey: {
      type: String,
      default: "id",
    },
    schema: {
      type: Object,
      required: true,
    },
    service: {
      type: String,
      required: true,
    },
    method: {
      type: String,
      default: "create",
    },
    label: {
      type: String,
      default: "",
    },
    prepareData: {
      type: Function,
      default: () => {},
    },
    contentClass: {
      type: String,
      default: "",
    },
  });

  // State
  const loading = ref(false);
  const model = ref({});
  const form = ref(null);

  // Watch effect
  watch(
    vModel,
    () => {
      model.value = makeModel(props.schema || {});
      if (props.item) getPrepare(props.item, model.value);
    },
    { immediate: true },
  );

  // Methods
  const submit = async () => {
    try {
      if (!form.value.validate()) throw 600;

      if (!loading.value) loading.value = true;
      const data = postPrepare(model.value);

      if (props.prepareData) props.prepareData(data, model.value);

      const services = useServices();

      const response = await services[props.service][props.method](
        data,
        props.item ? props.item[props.itemKey] : {},
      );

      vModel.value = false;
      showMessage(props.item ? 1006 : 1008);
      emit("onComplete", response?.data);
    } catch (error) {
      showErrorMessage(error);
    } finally {
      loading.value = false;
    }
  };
</script>
