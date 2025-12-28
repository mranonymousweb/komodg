<template>
  <div class="user-dashboard-info md:px-5">
    <base-row v-if="!isEditMode">
      <base-col v-for="(item, index) in items" :key="index" cols="12" md="6">
        <elements-title-box-item-8
          :title="item.title"
          :detail="userStore?.user[item.key]"
          class="pb-10"
          customClasses="text-30"
        />
      </base-col>
    </base-row>
    <base-row v-else>
      <base-col cols="12">
        <form-container ref="form">
          <form-base class="mb-4 sm:mb-3" :model="model" :schema="schema" />
        </form-container>
      </base-col>
    </base-row>
    <div class="mb-20 h-12 w-full md:mb-0 md:mr-auto md:w-44">
      <base-btn
        class="button w-full rounded-16 bg-secondary text-white"
        :loading="loadingUser"
        @click="isEditMode ? sendFormData() : switchToEdite()"
      >
        {{ isEditMode ? "ذخیره تغییرات" : "ویرایش اطلاعات" }}
      </base-btn>
    </div>
  </div>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useUserApi } from "@/composables/models/user/api";
  import { useUserStore } from "@/stores/user";

  const form = ref(null);

  const { updateUser, loadingUser } = useUserApi();
  const userStore = useUserStore();

  const isEditMode = ref(false);

  const items = ref([
    { title: "نام و نام خانوادگی", key: "first_name" },
    { title: "نام کاربری ", key: "last_name" },
    { title: "شماره تلفن ", key: "cellphone" },
    { title: "ایمیل ", key: "email" },
  ]);

  const { model, schema } = useGlobalSchema({
    first_name: {
      type: "form-text-field",
      label: "نام",
      col: {
        cols: 12,
        sm: 6,
      },
      rules: [rules.persian_string, rules.required],
      placeholder: "احمد",
      backgroundColor: "white",
      initValue: userStore.user?.first_name,
      labelStyle: "dark-black-tex text-16 font-extrabold",
      contentStyle: "mb-8 text-field",
      hideDetails: false,
      rounded: "12px",
      height: "48px",
    },

    last_name: {
      type: "form-text-field",
      label: "نام خانوادگی",
      col: {
        cols: 12,
        sm: 6,
      },
      rules: [rules.persian_string, rules.required],
      placeholder: "محمدی",
      backgroundColor: "white",
      initValue: userStore.user?.last_name,
      labelStyle: "dark-black-tex text-16 font-extrabold",
      hideDetails: false,
      contentStyle: "mb-8 text-field",
      rounded: "12px",
      height: "48px",
    },

    cellphone: {
      type: "form-text-field",
      label: "شماره تلفن",
      col: {
        cols: 12,
        sm: 6,
      },
      rules: [rules.phone, rules.required],
      placeholder: "091501234567",
      backgroundColor: "white",
      initValue: userStore.user?.cellphone,
      labelStyle: "dark-black-tex text-16 font-extrabold",
      hideDetails: false,
      contentStyle: "mb-8 text-field",
      rounded: "12px",
      height: "48px",
    },

    email: {
      type: "form-text-field",
      label: "ایمیل",
      col: {
        cols: 12,
        sm: 6,
      },
      rules: [rules.email, rules.required],
      placeholder: "mohamad.ahmadi@gmail.com",
      backgroundColor: "white",
      initValue: userStore.user?.email,
      labelStyle: "dark-black-tex text-16 font-extrabold",
      hideDetails: false,
      contentStyle: "mb-8 text-field",
      rounded: "12px",
      height: "48px",
    },
  });

  const switchToEdite = () => {
    isEditMode.value = !isEditMode.value;
  };

  const sendFormData = async () => {
    if (!form.value.validate()) return;

    const isChangedProfile = [
      "first_name",
      "last_name",
      "email",
      "cellphone",
    ].some((key) => model[key] !== userStore.user[key]);

    if (!isChangedProfile) {
      isEditMode.value = false;

      return;
    }

    const response = await updateUser(model, userStore.user?.id);

    if (response?.failed) return;

    userStore.setUser(response.data);

    model.value = makeModel(schema);
    form.value.resetValidation();
    isEditMode.value = false;
  };
</script>

<style lang="scss">
  .user-dashboard-info {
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
