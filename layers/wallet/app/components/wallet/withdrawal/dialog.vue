<template>
  <base-dialog
    v-model="vModel"
    :fullscreen="$display.xsAndDown"
    contentClass="sm:w-[400px] w-[300px] sm:p-6 p-3 !border-2 !border-gray-500"
    class="rounded-lg"
  >
    <base-card class="w-full overflow-hidden text-center">
      <base-card-title class="relative justify-between !p-0">
        <p class="text-20 font-bold">تسویه حساب</p>

        <nuxt-icon
          class="absolute left-0 top-0 cursor-pointer"
          color="black"
          name="mdi:close"
          @click="vModel = false"
        />
      </base-card-title>

      <div class="py-2 text-right text-14">
        <div>
          <span class="">موجودی کل: </span>
          <span>{{ totalBalance }} تومان</span>
        </div>

        <div>
          <span class="">موجودی قابل برداشت: </span>
          <span>{{ withdrawable }} تومان</span>
        </div>

        <div class="mt-2 text-13">
          برای اطلاعات بیشتر درباره کارمزد و روند انجام تسویه
          <nuxt-link class="text-secondary underline">
            اینجا کلیک کنید
          </nuxt-link>
        </div>
      </div>
      <div class="mx-10 h-[1px] bg-gray-300" />

      <base-card-text class="!p-0">
        <form-container ref="form" class="my-10">
          <div v-if="step === 1" class="flex">
            <form-container ref="formRef" class="flex-1" @submit.prevent>
              <form-text label="مبلغ" />

              <form-text-price-field
                v-model="amount"
                :rules="[
                  rules.required,
                  rules.numeric,
                  (v) => {
                    return (
                      +v?.replace(/,/g, '') <= userStore.user.balance ||
                      'مبلغ وارد شده بیشتر از موجودی قابل برداشت است'
                    );
                  },
                ]"
                required
                height="48px"
                :noBorder="false"
                class="w-full border-black !px-0 text-center"
                inputClass="border w-full !px-0 border-black rounded-8"
                variant="filled"
                backgroundColor="white"
              />
            </form-container>
          </div>
          <div v-if="step === 2">
            <form-container ref="formRef2" @submit.prevent>
              <form-text label="کد پیامکی" />

              <form-otp
                v-model="code"
                inputClass="w-[38%] md:w-[100%] h-[48px] text-center border rounded-md focus:ring-2 focus:ring--blue-soft-frost focus:border-blue-soft-frost !outline-none transition-all duration-200"
                class="border-otp blue-frost-bg mx-0 block rounded-lg"
              />
            </form-container>
          </div>
        </form-container>

        <div class="mx-10 h-[1px] bg-gray-400" />

        <div class="flex items-center justify-between gap-2 pb-4 sm:gap-4">
          <base-btn
            v-if="step === 2"
            class="mt-2 rounded-12 bg-primary text-white"
            :loading="loadingWithdraw"
            width="100px"
            @click="submitWithdraw"
          >
            <span class="mx-4"> ثبت </span>
          </base-btn>
          <base-btn
            v-if="step === 1"
            class="mt-2 rounded-12 bg-primary text-white"
            :loading="loadingOtp"
            @click="sendOtp"
          >
            ثبت با رمز پیامکی
          </base-btn>

          <base-btn
            :loading="loadingWithdraw || loadingOtp"
            width="100px"
            class="mt-2 rounded-12"
            variant="outlined"
            @click="close"
          >
            <span class="mx-4"> انصراف </span>
          </base-btn>
        </div>
      </base-card-text>
    </base-card>
  </base-dialog>
</template>

<script setup>
  import { useWithdrawApi } from "@/composables/models/withdraw/api";
  import { useOtpApi } from "@/composables/models/otp/api";
  import { useUserStore } from "@/stores/user";

  const vModel = defineModel({ type: Boolean, required: true });
  const emit = defineEmits(["getList"]);

  defineProps({
    totalBalance: { type: Number, default: 0 },
    withdrawable: { type: Number, default: 0 },
  });

  const { createWithdraw, loadingWithdraw } = useWithdrawApi();
  const { createOtp, loadingOtp } = useOtpApi();
  const userStore = useUserStore();

  const form = ref(null);
  const code = ref(null);
  const step = ref(1);
  const amount = ref(null);
  const formRef = ref(null);
  const formRef2 = ref(null);

  const sendOtp = async () => {
    if (!formRef.value.validate()) return showErrorMessage(600);

    const data = new FormData();
    data.append("cellphone", userStore?.user?.cellphone);

    const response = await createOtp(data);

    if (response?.failed) return;
    step.value = 2;
  };

  const close = () => {
    vModel.value = false;
    step.value = 1;
  };

  const submitWithdraw = async () => {
    if (!code?.value) return showErrorMessage(600);
    const response = await createWithdraw(
      postPrepare({
        amount: amount.value,
        cellphone: userStore.user.cellphone,
        code: code.value?.join?.(""),
      }),
    );

    if (response?.failed) return;

    vModel.value = false;
    step.value = 1;

    emit("getList");
  };
</script>
