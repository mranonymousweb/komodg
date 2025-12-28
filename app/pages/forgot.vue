<template>
  <base-row no-gutters class="expand items-center">
    <base-col
      sm="6"
      cols="12"
      class="background overflow-hidden"
      :class="$display.smAndUp ? 'expand' : ''"
    >
      <base-img
        width="100%"
        height="100vh"
        :max-height="$display.smAndUp ? '100vh' : '60vh'"
        cover
        src="/img/login.jpg"
      />
    </base-col>
    <base-col
      sm="6"
      cols="12"
      class="flex flex-col items-center justify-center overflow-y-auto"
      :class="$display.smAndUp ? '' : 'max-height'"
    >
      <div class="expand" :class="$display.mdAndUp ? 'padding-x' : 'px-5'">
        <component
          v-if="currentComponent"
          :is="currentComponent"
          :model-value="model"
          @update:modelValue="updateModel"
        />
      </div>
    </base-col>
  </base-row>
</template>

<script setup>
  definePageMeta({
    layout: "empty",
    middleware: "auto-login",
  });

  const model = ref({
    currentStep: 1,
    cellphone: null,
    password: null,
    isPassword: false,
    code: null,
    typeLogin: null,
  });

  const currentComponent = computed(() => {
    const components = ["auth-forget", "auth-forget-recovery"];

    if (
      model.value.currentStep > 0 &&
      model.value.currentStep <= components.length
    )
      return resolveComponent(components[model.value.currentStep - 1]);

    return null;
  });

  const updateModel = (data) => {
    model.value = {
      ...model.value,
      ...data,
    };
  };
</script>

<style scoped lang="scss">
  .padding-x {
    padding-right: 20%;
    padding-left: 20%;
  }
</style>
