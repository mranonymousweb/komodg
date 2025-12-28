<template>
  <base-dialog
    v-model="vModel"
    :fullscreen="$display.xsAndDown"
    contentClass="sm:w-[400px] w-[300px] sm:p-6 p-3 !border-2 !border-gray-500"
    class="rounded-lg"
  >
    <base-card class="w-full overflow-hidden text-center">
      <base-card-title class="relative justify-between !p-0">
        <p class="text-20 font-bold">ثبت شبا</p>

        <nuxt-icon
          class="absolute left-0 top-0 cursor-pointer"
          color="black"
          name="mdi:close"
          @click="vModel = false"
        />
      </base-card-title>

      <!-- <div class="mx-10 h-[1px] bg-gray-300" /> -->

      <base-card-text class="!p-0">
        <form-container ref="form" class="my-10">
          <form-base :model="model" :schema="schema" />
        </form-container>

        <div class="mx-10 h-[1px] bg-gray-400" />

        <div class="flex items-center justify-between gap-2 pb-4 sm:gap-4">
          <base-btn
            :loading="loadingUser"
            class="mt-2 rounded-12 bg-primary text-white"
            @click="createsheba"
          >
            ثبت شبا
          </base-btn>

          <base-btn
            width="100px"
            class="mt-2 rounded-12"
            variant="outlined"
            :loading="loadingUser"
            @click="vModel = false"
          >
            انصراف
          </base-btn>
        </div>
      </base-card-text>
    </base-card>
  </base-dialog>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { rules } from "@/utils/form-rules";
  import { useUserApi } from "@/composables/models/user/api";

  const vModel = defineModel({ type: Boolean, required: true });

  const { updateUser, loadingUser } = useUserApi();
  const userStore = useUserStore();

  const form = ref(null);

  const { model, schema } = useGlobalSchema({
    labelAmount: {
      type: "form-text",
      label: "شبا",
      col: { cols: 2, sm: 2 },
    },
    sheba: {
      type: "form-text-field",
      rules: [
        rules.required,
        rules?.numeric,
        rules.min(16, "شماره شبا باید 16عدد باشد."),
      ],
      maxlength: 16,
      rounded: "12px",
      backgroundColor: "white",
      height: "48px",
      postfix: "IR",
      col: { cols: 10, sm: 10 },
      initValue: "",
      variant: "outlined",
    },
  });

  const createsheba = async () => {
    if (!form.value.validate()) return showErrorMessage(600);

    const response = await updateUser(
      postPrepare({ sheba: model?.sheba }),

      userStore.user?.id,
    );

    if (response?.failed) return;
    userStore.setUser(response.data);
    vModel.value = false;
    model.sheba = "";
  };
</script>
