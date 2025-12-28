<template>
  <div class="wallet-charge">
    <elements-title-box-item-8
      title="اعتبار فعلی شما:"
      :detail="` ${new Intl.NumberFormat().format(
        userStore?.user?.wallet,
      )} تومان`"
      class="pb-10"
      customClasses="text-30"
      boxStyle="flex items-center flex-col"
      titleStyle="font-normal text-16 mb-3"
      subTitleStyle="font-extrabold text-20"
    />
    <p
      class="mb-10 text-center text-16 font-normal text-dark-gray md:text-start"
    >
      مبلغ مورد نظر خود را انتخاب کرده و یا در کادر زیر وارد کنید
    </p>
    <!-- <v-radio-group v-model="radios" inline class="w-full">
      <base-row class="align-cneter justify-center">
        <base-col
          v-for="item in radioItems"
          :key="item.value"
          cols="12"
          md="6"
          lg="3"
          class="p-2"
        >
          <v-radio :label="item.label" :value="item.value">
            <template #label> </template>
          </v-radio>
        </base-col>
      </base-row>
    </v-radio-group> -->
    <div
      class="flex flex-col items-start md:flex-row md:justify-center md:gap-2 lg:gap-5"
    >
      <form-radio
        v-for="item in radioItems"
        :key="item.value"
        v-model="radios"
        :value="item.value"
        :label="`${new Intl.NumberFormat().format(item.label)} تومان`"
        :template="4"
      />
    </div>
    <div class="pt-10 md:px-5 lg:px-10">
      <elements-form-item-1
        v-model:phoneNumber="radios"
        isPrice
        placeHolder=""
        :rule="[rules.required, rules.numeric]"
        :btnWidth="$display.smAndDown ? '!w-full' : '!w-48'"
        :loading="loadingCharge"
        @sendForm="chargeHandler"
      />
    </div>
  </div>
</template>

<script setup>
  import { rules } from "@/utils/form-rules";
  import { useChargeApi } from "@/composables/models/charge/api";
  import { useUserStore } from "@/stores/user";

  const radioItems = [
    { label: "10000000", value: "10000000" },
    { label: "20000000", value: "20000000" },
    { label: "30000000", value: "30000000" },
    { label: "40000000", value: "40000000" },
  ];

  const radios = ref(null);
  const { chargePay, loadingCharge } = useChargeApi();
  const userStore = useUserStore();

  const chargeHandler = async (value) => {
    const response = await chargePay(postPrepare({ price: value }));
    if (response.failed) return;
    showMessage(1003, "info");
    window.open(response.data.action, "_blank");
  };
</script>

<style lang="scss">
  .wallet-charge {
    .v-selection-control-group {
      color: var(--dark-black);
    }
    .mdi-radiobox-marked::before {
      color: var(--primary) !important;
    }
    .v-selection-control__input > .nuxt-icon,
    .v-label {
      opacity: 1;
    }
  }
</style>
