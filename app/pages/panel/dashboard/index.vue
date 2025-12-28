<template>
  <div class="p-10 md:rounded-12 ">
    <user-dashboard-heading
      :hasIcon="false"
      hasBackBtnMobile
      class="md:mb-3"
      @goBack="goBack"
    />
    <base-divider />
    <div>
      <base-row v-if="!isEditMode">
        <base-col v-for="(item, index) in items" :key="index" cols="12" md="6">
          <elements-title-box-item-8
            :title="item.title"
            :detail="userStore?.user[item.key] || '-'"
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
          class="button w-full rounded-16 bg-primary text-white"
          :loading="loadingUser"
          @click="isEditMode ? sendFormData() : switchToEdite()"
        >
          {{ isEditMode ? "ذخیره تغییرات" : "ویرایش اطلاعات" }}
        </base-btn>
      </div>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useUserApi } from "@/composables/models/user/api";
  import { useUserStore } from "@/stores/user";

  ///// page meta /////
  definePageMeta({
    layout: "dashboard",
    middleware: "dashboard",
  });

  ///// v-models /////

  ///// props/emits /////

  ///// refs /////
  const router = useRouter();
  const { updateUser, loadingUser } = useUserApi();
  const userStore = useUserStore();
  const countyStore = useCountyStore();

  const isEditMode = ref(false);
  const form = ref(null);

  const items = ref([
    { title: "نام و نام خانوادگی", key: "first_name" },
    { title: "شماره تلفن ", key: "cellphone" },
    { title: "ایمیل ", key: "email" },
    { title: "رمزعبور", key: "password" },
    { title: "آدرس", key: "address" },
    { title: "بیوگرافی", key: "desc" },
  ]);

  const { model, schema } = useGlobalSchema({
    first_name: {
      type: "form-text-field",
      label: "نام و نام خانوادگی",
      backgroundColor: "white",
      class: "my-sm-2",
      noBorder: false,
      variant: "outlined",
      inputClass: "py-1",
      rules: [rules.persian_string, rules.required],
      col: { cols: 12, md: 6 },
      labelClass: "tertiary-text font-regular my-2 text-14",
      initValue: userStore?.user?.first_name,
    },

    cellphone: {
      type: "form-text-field",
      label: "شماره تلفن",
      rules: [rules.phone, rules.required],
      backgroundColor: "white",
      class: "my-sm-2 ",
      variant: "outlined",
      labelClass: "tertiary-text font-regular my-2 text-14",
      noBorder: false,
      inputClass: "py-1",
      col: { cols: 12, md: 6 },
      initValue: userStore?.user?.cellphone,
    },
    email: {
      type: "form-text-field",
      backgroundColor: "white",
      class: "my-sm-2 ",
      variant: "outlined",
      labelClass: "tertiary-text font-regular my-2 text-14",
      noBorder: false,
      inputClass: "py-1",
      label: "ایمیل",
      rules: [rules.email, rules.required],
      col: { cols: 12, md: 6 },
      initValue: userStore?.user?.email,
    },
    password: {
      type: "form-text-field",
      labelClass: "tertiary-text font-regular my-2 text-14",
      label: "رمز عبور",
      backgroundColor: "white",
      class: "my-sm-2 ",
      variant: "outlined",
      inputClass: "py-1",
      password: true,
      noBorder: false,
      col: { cols: 12, md: 6 },
    },
    birth_county_id: {
      type: "form-auto-complete",
      label: "شهر",
      rules: [rules.required],
      required: true,
      itemText: "name",
      itemValue: "id",
      class: "text-dark-gry",
      variant: "outlined",
      noFetch: true,
      backgroundColor: "white",
      initValue: userStore?.user?.birth_county_id,
      items: [],
      loading: true,
      col: { cols: 12 },
    },
    address: {
      type: "form-text-field",
      backgroundColor: "white",
      class: "my-sm-2 ",
      variant: "outlined",
      labelClass: "tertiary-text font-regular my-2 text-14",
      noBorder: false,
      inputClass: "py-1",
      label: "آدرس",
      rules: [
        rules.min(5, "حداقل 5 کاراکتر وارد کنید"),
        rules.max(255, "حداکثر 255 کاراکتر وارد کنید."),
      ],
      col: { cols: 12 },
      initValue: userStore?.user?.address,
    },
    desc: {
      type: "form-text-area",
      labelClass: "tertiary-text font-regular my-2 text-14",
      label: "بیوگرافی",
      backgroundColor: "white",
      rules: [
        rules.min(20, "حداقل 10 کاراکتر وارد کنید"),
        rules.max(255, "حداکثر 255 کاراکتر وارد کنید."),
      ],
      class: "my-sm-2 ",
      variant: "outlined",
      noBorder: false,
      col: { cols: 12 },
      initValue: userStore?.user?.desc ?? userStore?.user?.bio,
    },
  });

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const goBack = () => {
    router.go(-1);
  };

  const switchToEdite = () => {
    isEditMode.value = !isEditMode.value;
  };

  const sendFormData = async () => {
    if (!form.value.validate()) return showErrorMessage(600);

    const isChangedProfile = [
      "first_name",
      "cellphone",
      "password",
      "email",
      "address",
      "desc",
    ].some((key) => model[key] !== userStore.user[key]);

    if (!isChangedProfile) {
      isEditMode.value = false;

      return;
    }

    const response = await updateUser(postPrepare(model), userStore.user?.id);

    if (response?.failed) return;

    userStore.setUser(response.data);

    model.value = makeModel(schema);
    form.value.resetValidation();
    isEditMode.value = false;
  };

  ///// watchers /////

  ///// lifecycle /////

  const initializeCounties = async () => {
    const response = await countyStore.getCounties();
    schema.birth_county_id.items = response.data;
    schema.birth_county_id.loading = false;
  };

  initializeCounties();
</script>
