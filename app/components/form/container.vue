<template>
  <form novalidate @submit.prevent="onSubmit">
    <slot />
  </form>
</template>

<script setup>
  const emit = defineEmits(["submit"]);

  const inputs = ref([]);

  const register = (input) => {
    inputs.value.push(input);
  };

  const unregister = (input) => {
    const index = inputs.value.findIndex((inp) => input.id == inp.id);

    if (index !== -1) inputs.value.splice(index, 1);
  };

  const reset = () => {
    inputs.value.forEach((input) => input.reset());
  };

  const resetValidation = () => {
    inputs.value.forEach((input) => input.resetValidation());
  };

  const validate = () =>
    inputs.value.reduce((isValid, input) => isValid & input.validate(), true);

  const onSubmit = () => {
    const isValid = validate();
    emit("submit", { isValid });
  };

  provide("form", {
    register,
    unregister,
  });

  defineExpose({
    reset,
    validate,
    resetValidation,
  });
</script>
