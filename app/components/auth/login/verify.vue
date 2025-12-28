<template>
  <base-row
    no-gutters
    class="my-5 w-full flex-col items-center justify-center sm:justify-start"
  >
    <base-col v-if="!vModel.isPassword" cols="12" class="text-center">
      <div class="flex items-center justify-center gap-2">
        <h4 class="text-20 font-bold text-black">کد تأییدتو وارد‌کن</h4>
      </div>

      <base-row
        no-gutters
        class="mt-10 flex-col items-center justify-center sm:justify-start"
      >
        <base-col md="12" cols="10" class="my-2">
          <p class="text-center text-12 font-normal text-tertiary">
            کد تایید برای شماره {{ vModel?.cellphone }} پیامک شد.
          </p>
        </base-col>
      </base-row>
      <form-container
        ref="formRef"
        class="flex flex-col items-center justify-center"
      >
        <!-- <form-text-field
          v-model="vModel.code"
          :rules="[rules.required]"
          required
          height="48px"
          :noBorder="false"
          class="w-full border-black !px-0 text-center"
          inputClass="border w-full !px-0 border-black rounded-8"
          variant="filled"
          backgroundColor="white"
        /> -->
        <form-otp
          v-model="vModel.code"
          inputClass="w-[38%] md:w-[100%] h-[48px] text-center border rounded-md focus:ring-2 focus:ring--blue-soft-frost focus:border-blue-soft-frost !outline-none transition-all duration-200"
          class="border-otp blue-frost-bg mx-0 block rounded-lg"
        />
        <auth-timer class="mb-4" :cellphone="vModel.cellphone" />
        <div class="w-full px-3">
          <base-btn
            elevation="0"
            block
            height="48px"
            class="primary-bg rounded-12 text-white"
            :loading="loadingUser"
            @click="login"
          >
            تایید
          </base-btn>
        </div>
      </form-container>
    </base-col>
    <base-col v-else cols="12" class="text-center">
      <form-container ref="formRef" class="expand m-0 p-0">
        <form-base
          :model="model"
          class="m-0 p-0"
          :col="{ cols: 12 }"
          :schema="schema"
        />
        <div class="justify-space-between flex items-center">
          <div>
            <router-link to="/forgot">
              <p class="text-14 font-normal">فراموشی رمز عبور</p>
            </router-link>
          </div>
          <v-checkbox
            class="flex justify-end"
            color="var(--primary)"
            label="مرا به خاطر بسپار"
            value=""
          />
        </div>
        <base-btn
          elevation="0"
          block
          height="48px"
          class="my-2 rounded-12 bg-primary text-white"
          :loading="loadingUser"
          @click="login"
        >
          ورود
        </base-btn>
      </form-container>
      <!-- <base-divider
        lineClass="gray-bg"
        class="mx-2 my-5"
        titleClass="text-16 font-normal "
      >
        <base-btn
          plain
          light
          variant="text"
          color="black"
          class="black-text cursor-pointer px-0 text-16"
          @click.prevent="navigateBack"
        >
          ورود با کد
        </base-btn>
      </base-divider> -->
    </base-col>
  </base-row>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useUserApi } from "@/composables/models/user/api";

  const vModel = defineModel({
    type: Object,
    required: true,
  });

  const formRef = ref(null);

  const router = useRouter();

  const { authenticate, loadingUser } = useUserApi();

  const { model, schema } = useGlobalSchema({
    cellphone: {
      type: "form-text-field",
      label: "نام کاربری",
      variant: "outlined",
      backgroundColor: "white",
      noBorder: false,
      required: true,
      height: "48px",
      class: "login-input ltr",
      rules: [rules.required],
      col: { cols: 12 },
    },
    password: {
      type: "form-text-field",
      backgroundColor: "white",
      noBorder: false,
      label: "رمز عبور",
      class: "login-input ltr",
      height: "48px",
      required: true,
      variant: "outlined",
      password: true,
      col: { cols: 12 },
      rules: [rules.required],
    },
  });

  // const handleClick = () => {
  //   vModel.value = { isPassword: !vModel.value.isPassword };
  // };

  const login = async () => {
    if (!formRef.value.validate()) {
      showErrorMessage(600);

      return;
    }

    vModel.value = {
      cellphone: model.cellphone || vModel.value.cellphone,
      password: model.password,
    };

    console.log("vModel.value.code", vModel.value.code);

    const response = await authenticate(
      model.cellphone || vModel.value.cellphone,
      model.password,
      // vModel.value.code,
      vModel.value.code?.join?.(""),
      vModel.value.isPassword,
    );

    console.log("response", response.data?.[1]?.first_name);
    if (response?.failed) return;
    showMessage(1002);

    if (!response.data?.first_name) vModel.value = { currentStep: 3 };
    else router.push("/panel/dashboard");
  };

  // const navigateBack = () => {
  //   vModel.value = { currentStep: 1, isPassword: false };
  // };
</script>

<style scoped lang="scss">
  .border-otp .v-field {
    background-color: #c0cbf9;
  }
</style>
