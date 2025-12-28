<template>
  <base-dialog
    v-model="vModel"
    :fullscreen="$display.xsAndDown"
    contentClass="sm:w-[600px] w-[350px]"
    class="rounded-lg"
  >
    <base-card class="w-full overflow-hidden text-center">
      <base-card-title class="justify-between !p-0">
        <p class="text-16 font-bold"> ثبت آدرس </p>
        <nuxt-icon
          class="cursor-pointer"
          color="black"
          name="mdi:close"
          @click="vModel = false"
        />
      </base-card-title>
      <base-card-text class="!p-0">
        <form-container ref="form">
          <form-base class="pa-0" :model="model" :schema="schema" />
        </form-container>
        <base-btn
          block
          dark
          large
          :loading="loadingAddress"
          class="mt-4 rounded-12 bg-primary"
          elevation="0"
          @click="submit"
        >
          ثبت آدرس
        </base-btn>
      </base-card-text>
    </base-card>
  </base-dialog>
</template>

<script setup>
  import { useAddressApi } from "@/composables/models/address/api";
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useUserStore } from "@/stores/user";
  import { useCountyStore } from "@/stores/county";

  const vModel = defineModel({ type: Boolean, required: true });
  const emit = defineEmits(["getList"]);
  const userStore = useUserStore();
  const countyStore = useCountyStore();
  // const showRegisterChanges = ref(false);

  const { createAddress, loadingAddress } = useAddressApi();

  const form = ref(null);

  const { model, schema } = useGlobalSchema({
    first_name: {
      type: "form-text-field",
      label: "نام",
      rules: [rules.required],
      rounded: "12px",
      backgroundColor: "white",
      col: { cols: 12, sm: 6 },
      required: true,

      initValue: [userStore.user.first_name],
    },
    last_name: {
      type: "form-text-field",
      label: "نام خانوادگی",
      rules: [rules.required],
      required: true,

      backgroundColor: "white",
      initValue: [userStore.user.last_name],
      col: { cols: 12, sm: 6 },
    },
    phone: {
      type: "form-text-field",
      label: "شماره همراه",
      col: { cols: 12, sm: 6 },

      backgroundColor: "white",
      required: true,

      rules: [rules.required, rules.cellphone],
    },
    postal_code: {
      type: "form-text-field",
      label: "کد پستی",
      required: true,

      rules: [rules.numeric, rules.required, rules.max(10, "کدپستی مجاز نیست")],
      col: { cols: 12, sm: 6 },
    },
    title: {
      type: "form-text-field",
      label: "عنوان آدرس (مثال محل کار یا منزل)",
      rules: [rules.required],
      col: { cols: 12, sm: 7 },
      required: true,
    },
    county_id: {
      type: "form-auto-complete",
      label: "شهر",
      rules: [rules.required],
      required: true,

      itemText: "name",
      itemValue: "id",
      class: "text-dark-gry",
      noFetch: true,
      backgroundColor: "white",
      items: [],
      loading: false,
      col: { cols: 12, sm: 5 },
    },
    address: {
      type: "form-text-field",
      label: "آدرس",
      rules: [rules.required],
      col: { cols: 12 },
      required: true,

      noResize: true,
    },
  });

  // Add this watch effect after schema definition
  // watchEffect(() => {
  //   if (props.item) {
  //     getPrepare(props.item, model);
  //     console.log("props.item", props.item.county?.id);

  //     model.county_id = props.item.county?.id || null;
  //     console.log("model.county_id", model.county_id);
  //   }
  // });

  const submit = async () => {
    if (!form.value.validate()) {
      toast.error("لطفا فرم را به درستی پر کنید");

      return;
    }

    const data = postPrepare(model);

    const response = await createAddress(data);

    if (response?.failed) return;

    vModel.value = false;
    emit("getList");
  };

  const initializeCounties = async () => {
    schema.county_id.loading = true;
    const response = await countyStore.getCounties();
    schema.county_id.items = response.data;
    schema.county_id.loading = false;
  };

  initializeCounties();
</script>
