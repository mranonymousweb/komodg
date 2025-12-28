<template>
  <base-row no-gutters class="w-full flex-col items-center justify-center">
    <base-col cols="12" class="expand text-center">
      <div class="flex items-center justify-center gap-2">
        <h4 class="text-20 font-bold text-black">ورود/ثبت‌ نام سریع</h4>
      </div>

      <form-container ref="formRef" @submit.prevent>
        <form-text
          label="برای گذاشتن آگهی، کمدتو باز کن | کد تأیید برات پیامک می‌شه :)"
          class="mt-10 text-center text-12 font-normal text-tertiary lg:text-14"
        />
        <form-text-field
          v-model="vModel.cellphone"
          :rules="[rules.phone, rules.numeric, rules.required]"
          required
          height="48px"
          :noBorder="true"
          class="text-field !px-0 text-center"
          inputClass="border border-black rounded-8"
          variant="filled"
          backgroundColor="white"
        />
      </form-container>
    </base-col>
    <base-col cols="12" class="my-2 flex flex-col px-3">
      <base-btn
        block
        size="large"
        elevation="0"
        height="48px"
        :loading="!vModel.isPassword ? loadingOtp : null"
        :disabled="vModel.isPassword || loadingUser"
        class="rounded-12 bg-primary text-white sm:px-0"
        @click="login"
      >
        <small class="text-16 font-bold text-white">کمدتو باز کن</small>
      </base-btn>
      <base-divider
        lineClass="gray-bg"
        class="mx-2 my-5"
        titleClass="text-16 font-normal "
      >
        <base-btn
          plain
          light
          variant="text"
          color="black"
          :loading="vModel.isPassword ? loadingOtp : null"
          class="black-text cursor-pointer px-0 text-16"
          @click.prevent="handleClick"
        >
          ورود با رمز عبور
        </base-btn>
      </base-divider>
    </base-col>

    <base-col cols="12" class="mt-4 flex items-center gap-2 text-right">
      <small class="text-10 leading-4 text-gray-500 sm:text-[11px]">
        <a
          class="font-bold text-[#1ABBB5] hover:underline"
          target="_blank"
          href="/pages/privacy-policy"
        >
          قوانین استفاده از خدمات
        </a>
        و
        <a
          class="font-bold text-[#1ABBB5] hover:underline"
          target="_blank"
          href="/pages/privacy-policy"
        >
          حریم خصوصی کمدتو
        </a>
        رو خوندم و قبول دارم.
      </small>
      <form-checkbox v-model="acceptRules" checkboxClass="checkbox-sm" />
    </base-col>
  </base-row>
</template>

<script setup>
  import { useOtpApi } from "@/composables/models/otp/api";
  import { useUserApi } from "@/composables/models/user/api";

  const vModel = defineModel({
    type: Object,
    required: true,
  });

  const formRef = ref(null);
  const acceptRules = ref(false);

  const { createOtp, loadingOtp } = useOtpApi();

  const { loadingUser } = useUserApi();

  const login = async () => {
    if (!formRef.value.validate()) {
      showErrorMessage(600);

      return;
    }

    if (!acceptRules.value) {
      showErrorMessage("برای ادامه، باید قوانین را قبول کنید");

      return;
    }

    const data = new FormData();
    data.append("cellphone", vModel.value.cellphone);

    const response = await createOtp(data);

    if (response?.failed) return;

    vModel.value = { currentStep: 2 };
  };

  const handleClick = () => {
    vModel.value = {
      isPassword: true,
      currentStep: 2,
      cellphone: null,
      password: null,
      code: null,
    };
  };
</script>
