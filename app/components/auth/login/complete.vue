<template>
  <div>
    <div class="my-5 w-full">
      <h4 class="text-20 font-bold text-black">
        فرم زیر رو پر کن دیگه تمومه!
      </h4>
      <form-container ref="formRef" @submit.prevent>
        <form-base :model="model" :schema="schema" class="p-0" />
        <form-radio-group
          :modelValue="role"
          label="کمدتو بساز ولی اول بگو از کدومایی؟"
          required
          hideDetails
          class="font-medium leading-[1] tracking-[0] text-[#4b5966]"
        >
          <form-radio
            v-for="(item, index) in roles"
            :key="item.value ?? index"
            :modelValue="role"
            :value="item?.value ?? 0"
            :label="item?.label"
            class="relative inline-block cursor-pointer pl-[26px] leading-[16px] tracking-[0] text-[#777] [&:not(:last-child)]:mb-4"
            color="light-green"
            size="sm"
            @click="role = item.value"
          />
        </form-radio-group>
      </form-container>
    </div>
    <div class="w-full px-1">
      <base-btn
        block
        rounded="lg"
        class="bg-primary text-sm font-bold text-white"
        :loading="loadingUser"
        @click="submit"
      >
        کمدمو بساز
      </base-btn>
    </div>
  </div>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useUserApi } from "@/composables/models/user/api";
  import { useUserStore } from "@/stores/user";
  import { useCountyStore } from "@/stores/county";

  const vModel = defineModel({
    type: Object,
    required: true,
  });

  const userStore = useUserStore();
  const { updateUser, loadingUser } = useUserApi();
  const countyStore = useCountyStore();

  const formRef = ref(null);

  const role = ref("user");

  const roles = [
    { label: "کاربر عادی", value: "user" },
    { label: "فروشگاه/مزون دارم", value: "seller" },
  ];

  const { model, schema } = useGlobalSchema({
    komod_name: {
      type: "form-text-field",
      height: "48px",
      label: "اسم کمدت",
      required: true,
      backgroundColor: "white",
      variant: "outlined",
      rules: [rules.required],
      col: { cols: 12 },
    },
    first_name: {
      type: "form-text-field",
      height: "48px",
      label: "نام کاربری",
      required: true,
      backgroundColor: "white",
      variant: "outlined",
      rules: [rules.required],
      col: { cols: 12 },
    },
    password: {
      type: "form-text-field",
      label: "رمز عبور",
      password: true,
      height: "48px",
      name: "pass",
      rules: [rules.numeric],
      backgroundColor: "white",
      autocomplete: "new-password",
      variant: "outlined",
      rules: [rules.required, rules.numeric],
      col: { cols: 12 },
    },
  });

  const submit = async () => {
    if (!formRef.value.validate()) {
      showErrorMessage(600);

      return;
    }

    const data = postPrepare(model);
    data.append("cellphone", vModel.value.cellphone);
    data.append("role", role.value);

    const response = await updateUser(data, userStore.user?.id);

    if (response?.failed) return;

    userStore.setUser(response.data);

    vModel.value = { currentStep: 4 };
  };

  const initializeCounties = async () => {
    const response = await countyStore.getCounties();
    schema.birth_county_id.items = response.data;
    schema.birth_county_id.loading = false;
  };

  initializeCounties();
</script>
