<template>
  <div
    class="flex flex-col items-center justify-between gap-4 rounded-10 border border-primary p-4"
  >
    <div class="flex w-full flex-col gap-4 text-12 text-dark-gray lg:text-16">
      <div class="line-clamp-1 break-all text-14"> {{ firstName }}</div>
      <div
        class="line-clamp-1 cursor-pointer break-all text-14 font-bold"
        @click.prevent="() => $emit('viewItem')"
        >نام محصول: {{ title }}</div
      >
      <div class="line-clamp-1 break-all text-14">کد سفارش: {{ code }}</div>
      <div class="text-14">تاریخ: {{ formatDatetime(date) }}</div>
      <div class="text-14">قیمت: {{ priceFormat }} </div>
      <div v-if="trackingCode" class="text-14"
        >کد پیگیری: {{ trackingCode }}
      </div>
      <!-- <div class="text-14">مدت زمان رزرو: {{ reserveDays }} روز</div> -->
      <div
        v-if="deadline && getUnixDifferenceTimeFromNow(deadline) < 0"
        class="flex text-14"
      >
        زمان اعتبار:
        <base-timer :dateTo="deadline" class="mr-2 text-14 font-semibold" />
      </div>
      <div v-if="payment?.created_at" class="text-14 text-success"
        >پرداخت موفق:
        {{ formatDatetime(payment.created_at, "HH:mm - jYYYY/jMM/jDD") }}</div
      >
    </div>

    <div v-if="isTwoBtn" class="flex w-full justify-between gap-2">
      <div class="w-full">
        <base-btn
          variant="fill"
          block
          class="!min-h-0 rounded-12 bg-primary text-14 text-white hover:text-dark-gray"
          :loading="primaryLoading || actionLoading"
          :disabled="disabledConfirm"
          @click.stop="
            () => (disabledConfirm ? undefined : $emit('primaryAction'))
          "
        >
          {{ textConfirmBtn }}
        </base-btn>
      </div>
      <div class="w-full">
        <base-btn
          variant="fill"
          block
          class="!min-h-0 rounded-12 border border-primary bg-transparent text-14 text-primary hover:text-dark-gray"
          :loading="primaryLoading || actionLoading"
          :disabled="disabledReject"
          @click.stop="
            () => (disabledReject ? undefined : $emit('secondaryAction'))
          "
        >
          {{ textRejectBtn }}
        </base-btn>
      </div>
    </div>

    <div v-else class="w-full">
      <base-btn
        block
        variant="fill"
        class="!min-h-0 w-full rounded-12 bg-primary text-14 text-white hover:text-dark-gray"
        :loading="actionLoading"
        :disabled="disabled"
        @click.stop="() => (disabled ? undefined : $emit('action'))"
      >
        {{ textBtn }}
      </base-btn>
    </div>
  </div>
</template>

<script setup>
  defineEmits(["primaryAction", "secondaryAction", "action", "viewItem"]);

  const props = defineProps({
    code: {
      type: [String, Number],
      default: "",
    },
    date: {
      type: String,
      default: "",
    },
    price: {
      type: [String, Number],
      default: "",
    },
    actionLoading: {
      type: Boolean,
      default: false,
    },

    primaryLoading: {
      type: Boolean,
      default: false,
    },
    disabledConfirm: {
      type: Boolean,
      default: false,
    },
    disabledReject: {
      type: Boolean,
      default: false,
    },
    title: {
      type: String,
      default: "",
    },

    disabled: {
      type: Boolean,
      default: false,
    },
    isTwoBtn: {
      type: Boolean,
      default: false,
    },

    textConfirmBtn: {
      type: String,
      default: "",
    },
    textRejectBtn: {
      type: String,
      default: "",
    },

    textBtn: {
      type: String,
      default: "",
    },
    firstName: {
      type: String,
      default: "",
    },
    deadline: {
      type: String,
      default: "",
    },
    trackingCode: {
      type: String,
      default: "",
    },
    payment: {
      type: Object,
      default: () => ({}),
    },
  });

  const disabledConfirm = computed(
    () =>
      props.disabledConfirm || getUnixDifferenceTimeFromNow(props.deadline) > 0,
  );

  const disabledReject = computed(
    () =>
      props.disabledReject || getUnixDifferenceTimeFromNow(props.deadline) > 0,
  );

  const disabled = computed(
    () => props.disabled || getUnixDifferenceTimeFromNow(props.deadline) > 0,
  );

  const priceFormat = computed(() => {
    if (props.price == 0 || props.price == null) return "ندارد";

    return `${formatNumber(props.price)} تومان `;
  });
</script>
