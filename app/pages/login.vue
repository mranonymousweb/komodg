<template>
  <div class="flex min-h-screen w-full items-center justify-center">
    <div
      class="w-full max-w-[450px] rounded-8 bg-white p-8 text-center sm:border sm:border-light-gray-2"
    >
      <div class="flex items-center">
        <base-btn
          v-if="model.currentStep > 1"
          variant="text"
          class="!p-0"
          @click="goBack"
        >
          <nuxt-icon name="mdi:arrow-right" size="22" class="mb-6" />
        </base-btn>
        <base-img
          src="/svg/logo.webp"
          class="mx-auto h-10 object-contain"
          alt="logo"
        />
      </div>

      <component
        v-if="currentComponent"
        :is="currentComponent"
        :model-value="model"
        @update:modelValue="updateModel"
      />
    </div>
  </div>
</template>

<script setup>
  definePageMeta({
    layout: "empty",
    middleware: "auto-login",
  });

  const route = useRoute();

  const model = ref({
    currentStep: route.query.step ? +route.query.step : 1,
    cellphone: null,
    password: null,
    isPassword: false,
    code: null,
  });

  const currentComponent = computed(() => {
    const components = [
      "auth-login-authentication",
      "auth-login-verify",
      "auth-login-complete",
      "auth-login-voice",
    ];

    if (
      model.value.currentStep > 0 &&
      model.value.currentStep <= components.length
    )
      return resolveComponent(components[model.value.currentStep - 1]);

    return null;
  });

  const goBack = () => {
    if (model.value.currentStep > 1) {
      model.value.currentStep -= 1;
    }
  };

  const updateModel = (data) => {
    model.value = {
      ...model.value,
      ...data,
    };
  };
</script>
