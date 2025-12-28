<template>
  <div class="user-dashboard-pass pt-13 px-5">
    <form-container ref="form">
      <form-base
        class="mb-4 justify-center sm:mb-3"
        :model="model"
        :schema="schema"
      />
    </form-container>
    <div class="mb-20 h-12 w-full md:mb-0 md:mr-auto md:w-44">
      <base-btn
        class="button w-full rounded-16 bg-secondary text-white"
        :loading="loadingUser"
        @click="sendFormData"
      >
        ذخیره تغییرات
      </base-btn>
    </div>
  </div>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useUserApi } from "@/composables/models/user/api";
  import { useUserStore } from "@/stores/user";

  const { updateUser, loadingUser } = useUserApi();
  const userStore = useUserStore();

  const form = ref(null);

  const isPasswordMatch = (value) =>
    model.password === value || "رمز عبور و تکرار رمز عبور مطابقت ندارند";

  const { model, schema } = useGlobalSchema({
    password: {
      type: "form-text-field",
      label: "رمز عبور جدید",
      col: {
        cols: 12,
        lg: 8,
      },
      rules: [rules.required],
      placeholder: "********",
      backgroundColor: "white",
      labelStyle: "text-dark-black text-16 font-extrabold",
      password: true,
      contentStyle: "flex gap-12 items-center mb-10 text-field",
      height: "48px",
    },

    password_confirmation: {
      type: "form-text-field",
      label: "تکرار رمز عبور جدید",
      col: {
        cols: 12,
        lg: 8,
      },
      rules: [rules.required, isPasswordMatch],
      placeholder: "********",
      backgroundColor: "white",
      labelStyle: "text-dark-black text-16 font-extrabold",
      password: true,
      contentStyle: "flex gap-12 items-center text-field",
      height: "48px",
    },
  });

  const sendFormData = async () => {
    if (!form.value.validate()) {
      showErrorMessage(600);

      return;
    }

    const response = await updateUser(model, userStore.user?.id);

    if (response?.failed) return;

    userStore.setUser(response.data);

    model.value = makeModel(schema);
    form.value.resetValidation();
  };
</script>

<style lang="scss">
  .user-dashboard-pass {
    .text-field .v-field__field .v-field__input {
      height: 48px;
    }

    .text-field .v-field__field .v-field__input::placeholder {
      color: var(--dark-black) !important;
      opacity: 0.95 !important;
      padding: 0 5px;
    }

    .form-inputs {
      padding: 4px 20px !important;
    }
  }
</style>
