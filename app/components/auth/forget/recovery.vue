<template>
  <div>
    <form-container ref="formRef">
      <form-otp
        v-model="vModel.code"
        class="border-otp blue-frost-bg mx-5 block rounded-12"
      />
      <auth-timer class="mt-4" :cellphone="vModel.cellphone" />

      <form-base :model="model" :schema="schema" />
    </form-container>

    <div>
      <base-btn
        block
        large
        elevation="0"
        height="48px"
        :loading="loadingUser"
        dark
        class="mt-5 rounded-12 bg-primary text-white"
        @click="recovery"
      >
        <small class="text-16 font-normal text-white">بازیابی و ورود</small>
      </base-btn>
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
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useUserApi } from "@/composables/models/user/api";

  const vModel = defineModel({
    type: Object,
    required: true,
  });

  const formRef = ref(null);

  const route = useRoute();
  const router = useRouter();
  const { recoveryPassword, loadingUser } = useUserApi();

  const { model, schema } = useGlobalSchema({
    passwordText: {
      type: "form-text",
      label: "لطفا رمز عبور جدید خود را وارد کنید",
      class: "tertiary-text font-normal my-5 text-center md:text-16 text-12",
      col: {
        cols: 12,
      },
    },
    newPassword: {
      type: "form-text-field",
      backgroundColor: "white",
      noBorder: false,
      placeholder: "رمز عبور خود را وارد کنید ",
      class: "login-input ltr",
      required: true,
      variant: "outlined",
      height: "48px",
      password: true,
      col: { cols: 12 },
      rules: [rules.required],
    },
    newPasswordConfirmation: {
      type: "form-text-field",
      backgroundColor: "white",
      noBorder: false,
      height: "48px",
      placeholder: "رمز عبور خود  را مجدد وارد کنید",
      class: "login-input ltr",
      required: true,
      variant: "outlined",
      password: true,
      col: { cols: 12 },
      rules: [rules.required],
    },
  });

  const recovery = async () => {
    if (!formRef.value.validate()) {
      showErrorMessage(600);

      return;
    }

    const data = postPrepare(model);
    data.append("cellphone", vModel.value.cellphone);
    data.append("code", vModel.value.code?.join?.(""));

    const response = await recoveryPassword(data);
    if (response?.failed) return;

    if (route.query.from)
      router.replace({
        path: "/login",
        query: route.query,
      });
    else router.push("/login");
  };
</script>
