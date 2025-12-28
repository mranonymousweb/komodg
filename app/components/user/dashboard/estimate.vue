<template>
  <div
    class="dashboard-estimate background-linear buy-history-list rounded-bottom relative z-1 flex flex-col overflow-hidden px-16 py-14"
  >
    <base-row>
      <base-col cols="4" class="pl-10">
        <base-row class="p-0">
          <base-col cols="12" class="text-right">
            <p class="text-20 font-semibold text-dark-gray"> نوع سایت </p>
          </base-col>
          <base-col cols="12" class="text-right">
            <span class="text-16 font-normal text-dark-gray">
              {{ vModel.siteType.title }}
            </span>
          </base-col>
          <div class="mt-5 w-full border-black" />
          <base-col cols="12" class="pt-5 text-right">
            <p class="text-20 font-semibold text-dark-gray">امکانات سایت </p>
          </base-col>
          <base-col cols="12" class="pt-5 text-right">
            <div
              v-for="(item, index) in vModel.siteFeature"
              :key="index"
              class="pb-5 text-20 font-semibold text-dark-gray"
            >
              {{ item.title }}
            </div>
          </base-col>
          <div class="mt-5 w-full border-black" />
          <base-col cols="12" class="pt-5 text-right">
            <p class="text-20 font-semibold text-dark-gray">
              {{ display.mdAndUp ? "تاریخ حدودی تحویل" : "تاریخ تحویل" }}
            </p>
          </base-col>
          <base-col cols="12" class="text-right">
            <span class="text-16 font-normal text-dark-gray">
              {{ calculateDate }}
            </span>
          </base-col>
        </base-row>
      </base-col>
      <base-col cols="8" class="md:p-0 lg:px-10">
        <v-card
          :class="display.lgAndUp ? 'border-style-card' : ''"
          class="rounded-16 px-4 py-8 md:px-6"
          elevation="0"
        >
          <v-card-text class="p-0">
            <base-row class="p-0 sm:p-3">
              <base-col cols="6" class="text-right">
                <p class="text-16 font-normal text-dark-gray"> هزینه پایه </p>
              </base-col>
              <base-col cols="6" class="text-left">
                <span class="text-16 font-normal text-dark-gray">
                  {{ new Intl.NumberFormat().format(vModel.base) }}
                </span>
                <span class="text-16 font-normal text-dark-gray">
                  {{ display.mdAndUp ? "تومان" : "ت" }}
                </span>
              </base-col>
              <base-col cols="6" class="text-right">
                <p class="text-16 font-normal text-dark-gray"
                  >هزینه امکانات انتخابی</p
                >
              </base-col>
              <base-col cols="6" class="text-left">
                <span class="text-16 font-normal text-dark-gray">
                  {{ new Intl.NumberFormat().format(vModel.price) }}
                </span>
                <span class="text-16 font-normal">
                  {{ display.mdAndUp ? "تومان" : "ت" }}
                </span>
              </base-col>
              <base-col cols="6" class="text-right">
                <p class="text-16 font-normal text-dark-gray">
                  هزینه پشتیبانی یک ماهه
                </p>
              </base-col>
              <base-col cols="6" class="text-left">
                <span class="text-16 font-normal text-dark-gray">
                  {{ new Intl.NumberFormat().format(vModel.support) }}
                </span>
                <span class="text-12 font-normal sm:text-16">
                  {{ display.mdAndUp ? "تومان" : "ت" }}
                </span>
              </base-col>
              <base-col cols="6" class="text-right">
                <p class="text-16 font-normal text-dark-gray">
                  مالیات بر ارزش افزوده
                  <span class="text-12 font-normal md:font-extrabold">
                    {{ display.mdAndUp ? "(۹ درصد)" : "(۹ %)" }}
                  </span>
                </p>
              </base-col>
              <base-col cols="6" class="text-left">
                <span class="text-16 font-normal text-dark-gray">
                  {{ new Intl.NumberFormat().format(vModel.tax) }}
                </span>
                <span class="text-12 font-normal sm:text-16">
                  {{ display.mdAndUp ? "تومان" : "ت" }}
                </span>
              </base-col>
              <div class="mt-5 w-full border-black" />
              <base-col cols="6" class="text-right">
                <p class="text-16 font-normal text-dark-gray">مجموع</p>
              </base-col>
              <base-col cols="6" class="text-left">
                <span class="text-16 font-normal">
                  {{ new Intl.NumberFormat().format(vModel.total) }}
                </span>
                <span class="text-16 font-normal">
                  {{ display.mdAndUp ? "تومان" : "ت" }}
                </span>
              </base-col>
            </base-row>
            <base-row class="p-0 sm:p-3">
              <base-col cols="12" class="pb-0 sm:my-2">
                <base-btn
                  dark
                  color="primary"
                  class="white--text rounded-12"
                  large
                  block
                  elevation="0"
                  @click="completeOrder"
                >
                  <span class="white-text text-16 font-semibold">
                    ثبت نهایی
                  </span>
                </base-btn>
              </base-col>

              <base-col cols="12" class="px-3">
                <base-btn
                  block
                  dark
                  class="white--text rounded-12"
                  large
                  elevation="0"
                  @click="reset"
                >
                  <p class="text-16 font-normal text-dark-gray"> تخمین مجدد </p>
                </base-btn>
              </base-col>
            </base-row>
          </v-card-text>
        </v-card>
      </base-col>
    </base-row>
  </div>
</template>

<script setup>
  import { useOrderApi } from "@/composables/models/order/api";
  import moment from "jalali-moment";

  const vModel = defineModel({
    type: Object,
    required: true,
  });

  const emit = defineEmits(["forward", "reset"]);

  const { finalizeOrder } = useOrderApi();

  const calculateDate = computed(() => {
    return moment(new Date()).format("jYYYY/jMM/jDD");
  });

  const reset = () => {
    emit("reset");
  };

  const completeOrder = async (orderCode) => {
    const response = await finalizeOrder(orderCode.code);

    vModel.value.priceData = {
      ...response,
    };

    emit("forward");
  };
</script>

<style lang="scss">
  .dashboard-estimate {
    .base-btn.base-btn--density-default {
      height: 48px !important;
    }
  }
</style>
