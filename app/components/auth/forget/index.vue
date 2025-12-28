<template>
  <div>
    <div>
      <form-container ref="formRef">
        <form-text
          label="برای بازیابی رمز عبور شماره موبایل خود را وارد کنید."
          class="tertiary-text my-5 text-center text-12 font-normal md:text-16"
        />
        <form-text-field
          v-model="vModel.cellphone"
          :rules="[rules.phone, rules.numeric, rules.required]"
          required
          height="48px"
          :noBorder="false"
          class="border-color text-field px-0"
          variant="outlined"
          backgroundColor="white"
        />

        <base-btn
          block
          size="large"
          elevation="0"
          height="48px"
          :loading="loadingOtp"
          class="my-2 rounded-12 bg-primary text-white sm:px-0"
          @click="submit"
        >
          <small class="text-16 font-normal text-white">
            تایید و دریافت کد
          </small>
        </base-btn>
      </form-container>
    </div>
    <div class="my-5 flex items-center justify-center sm:mt-16">
      <router-link to="/login">
        <small
          class="tertiary-text my-5 text-center text-12 font-normal md:text-16"
        >
          ورود به سایت
        </small>
      </router-link>
    </div>
  </div>
</template>

<script setup>
  import { useOtpApi } from "@/composables/models/otp/api";

  const vModel = defineModel({
    type: Object,
    required: true,
  });

  const formRef = ref(null);
  const { createOtp, loadingOtp } = useOtpApi();

  const submit = async () => {
    if (!formRef.value.validate()) {
      showErrorMessage(600);

      return;
    }

    const data = new FormData();
    data.append("cellphone", vModel.value.cellphone);
    const response = await createOtp(data);

    if (response?.failed) return;

    vModel.value = { currentStep: 2 };
  };
</script>
