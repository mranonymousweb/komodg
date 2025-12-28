<template>
  <form-base :model="vModel" :schema="_schema" class="mx-n1" />
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";

  const vModel = defineModel({
    type: Object,
    required: true,
  });

  const props = defineProps({
    schema: {
      type: Object,
      required: true,
    },
  });

  // TODO: check the mechanism later
  const { model, schema: _schema } = useGlobalSchema(props.schema);

  watch(
    () => model,
    (value) => {
      vModel.value = value;
    },
    {
      deep: true,
    },
  );

  onMounted(() => {
    Object.entries(vModel.value).forEach(([key, value]) => {
      if (model[key] === undefined) return;

      model[key] = value;
    });
  });
</script>
