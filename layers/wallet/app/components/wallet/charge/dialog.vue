<template>
  <base-dialog
    v-model="vModel"
    :fullscreen="$display.xsAndDown"
    contentClass="sm:w-[400px] w-[300px] sm:p-6 p-3 !border-2 !border-gray-500"
    class="rounded-lg"
  >
    <base-card class="w-full overflow-hidden text-center">
      <base-card-title class="relative justify-between !p-0">
        <p class="text-20 font-bold">شارژ کیف پول</p>

        <nuxt-icon
          class="absolute left-0 top-0 cursor-pointer"
          color="black"
          name="mdi:close"
          @click="vModel = false"
        />
      </base-card-title>

      <div class="py-2 text-right text-14">
        <span>موجودی فعلی: </span>
        <span>{{ totalBalance }} تومان</span>
      </div>

      <div class="mx-10 h-[1px] bg-gray-300" />

      <base-card-text class="!p-0">
        <form-container ref="form" class="my-10">
          <form-base :model="model" :schema="schema" />
        </form-container>

        <div class="mx-10 h-[1px] bg-gray-400" />

        <div class="flex items-center justify-between gap-2 pb-4 sm:gap-4">
          <base-btn
            :loading="loadingCharge"
            class="mt-2 rounded-12 bg-primary text-white"
            @click="chargeHandler"
          >
            رفتن به درگاه پرداخت
          </base-btn>

          <base-btn
            width="100px"
            class="mt-2 rounded-12"
            variant="outlined"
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
  import { useChargeApi } from "@/composables/models/charge/api";
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { rules } from "@/utils/form-rules";

  const vModel = defineModel({ type: Boolean, required: true });

  defineProps({
    totalBalance: { type: Number, default: 0 },
  });
  const { chargePay, loadingCharge } = useChargeApi();
  const form = ref(null);

  const { model, schema } = useGlobalSchema({
    labelAmount: {
      type: "form-text",
      label: "مبلغ شارژ",
      col: { cols: 3, sm: 3 },
    },
    price: {
      type: "form-text-price-field",
      rules: [rules.required],
      rounded: "12px",
      backgroundColor: "white",
      height: "48px",

      col: { cols: 9, sm: 8 },
      initValue: "",
      variant: "outlined",
    },
  });

  const chargeHandler = async () => {
    if (!form.value.validate()) return showErrorMessage(600);

    const response = await chargePay(postPrepare({ price: model?.price }));

    if (response?.failed) return;
    showMessage(1003, "info");
    const parsed = JSON.parse(response.data);
    const action = parsed.action;

    window.open(action, "_self");
  };
</script>
