<template>
  <div v-for="dashboard in ordersWithStatus" :key="dashboard.id">
    <elements-box-item-42
      :id="dashboard.id"
      :dashboards="dashboards"
      :title="dashboard.product?.name"
      :code="dashboard.code || ''"
      :date="dashboard.created_at"
      :price="dashboard.price"
      :status="dashboard.status"
      :role="dashboard?.user_type"
      :deadline="dashboard.status != '' ? dashboard?.deadline : null"
      :payment="dashboard?.last_payment"
      :trackingCode="dashboard?.tracking_code"
      :firstName="
        userStore.user.id == dashboard?.seller_id
          ? `اسم مشتری: ${dashboard?.created_by?.first_name}`
          : `اسم فروشنده: ${dashboard?.seller?.first_name} `
      "
      :primaryLoading="primaryLoading?.id === dashboard?.id && loadingReserve"
      :actionLoading="actionLoading?.id == dashboard?.id && loadingReserve"
      :reserveDays="dashboard?.days"
      v-bind="dashboard.statusConfig"
      @primaryAction="dashboard.statusConfig.primaryAction"
      @secondaryAction="dashboard.statusConfig.secondaryAction"
      @action="dashboard.statusConfig.onClick"
      @viewItem="
        $router.push(
          '/products/' +
            dashboard?.product?.code +
            `/${dashboard?.product?.slug}`,
        )
      "
    />
  </div>

  <base-dialog-quick-form
    v-model="showReturnedDialog"
    :schema="schemaReturned"
    service="reserve"
    method="returnReservation"
    :prepareData="(data) => data.append('reservation_id', selectedOrder.id)"
    @onComplete="onComplete"
  />

  <base-dialog-quick-form
    v-model="showSendDialog"
    :schema="schemaSend"
    label="کد پیگیری"
    service="reserve"
    method="sendProduct"
    :prepareData="(data) => data.append('reservation_id', selectedOrder.id)"
    @onComplete="(data) => updateStatus({ data }, selectedOrder.id)"
  />

  <base-dialog v-model="showDialog" :closeOnOverlayClick="false">
    <div class="flex justify-between">
      <p class="text-16 font-bold text-primary"> نظرسنجی </p>
      <nuxt-icon
        name="mdi-close"
        size="24"
        class="cursor-pointer"
        @click="showDialog = false"
      />
    </div>

    <form-container ref="form">
      <div class="my-3 h-[1px] w-full bg-light-gray" />
      <form-base class="pa-0" :model="model" :schema="schema" />
    </form-container>
    <base-btn
      block
      size="large"
      height="48px"
      class="rounded-12 bg-primary text-white sm:px-0"
      :disabled="!isFormValid"
      :loading="loadingReserve"
      @click="submit"
    >
      ثبت
    </base-btn>
  </base-dialog>
</template>

<script setup>
  import { useReserveApi } from "@/composables/models/reserve/api.js";
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import dashboard from "@/services/dashboard";
  import { colors } from "@/constants/colors";

  const emit = defineEmits(["getReservationAgain"]);

  const props = defineProps({
    filteredOrders: {
      type: Array,
      required: true,
    },
    dashboards: {
      type: Array,
      required: true,
    },
  });

  const {
    deletedReservation,
    confirmReservation,
    cancelReservation,
    borrowProduct,
    returnProduct,
    loadingReserve,
    createQuestion,
    submitReviewQuestions,
    payReservation,
  } = useReserveApi();

  const { $display } = useNuxtApp();
  const showDialog = ref(false);

  const showReturnedDialog = ref(false);
  const showSendDialog = ref(false);

  const selectedOrder = ref(null);

  const userStore = useUserStore();

  const primaryLoading = ref({
    id: null,
    loading: false,
  });

  const actionLoading = ref({
    id: null,
    loading: false,
  });

  const schemaReturned = ref({
    return_reason: {
      type: "form-text-field",
      label: "دلیل بازگشت کالا",
      rules: [rules.required],
      backgroundColor: colors["light-gray-2"],
      required: true,
      col: { cols: 12 },
    },
    return_desc: {
      type: "form-text-area",
      label: "توضیحات بازگشت کالا",
      rules: [rules.required],
      backgroundColor: colors["light-gray-2"],
      required: true,
      col: { cols: 12 },
    },
    return_image: {
      type: "form-select-file",
      label: "عکس",
      rules: [rules.max(1, "حداکثر 1 فایل باید انتخاب شود.")],
      accept: ["image/*"],
      maxFiles: 1,
      maxSize: 5,
      initValue: [],
      col: { cols: 12 },
    },
  });

  const schemaSend = ref({
    tracking_code: {
      type: "form-text-field",
      label: "کد پیگیری",
      rules: [rules.required],
      backgroundColor: colors["light-gray-2"],
      required: true,
      col: { cols: 12 },
    },
  });

  const statuses = (dashboard) => {
    const role = dashboard.user_type;
    const id = dashboard.id;
    const isSell = dashboard.type == "sell";

    const configs = {
      "در انتظار تایید":
        role === "seller"
          ? {
              disabled: false,
              isTwoBtn: true,
              textConfirmBtn: "تایید",
              textRejectBtn: "رد",
              disabledConfirm: false,
              disabledReject: false,
              primaryAction: () => confirmReserve(id),
              secondaryAction: () => rejectReserve(id),
            }
          : {
              disabledReject: true,
              isTwoBtn: true,
              textConfirmBtn: `لغو ${isSell ? "خرید" : "رزرو"}`,
              textRejectBtn: "در حال بررسی توسط فروشنده",
              // onClick: () => {},
              primaryAction: () => cancelReserve(id),
            },

      "در انتظار پرداخت":
        role === "seller"
          ? {
              isTwoBtn: true,
              textConfirmBtn: "در انتظار پرداخت",
              textRejectBtn: `لغو ${isSell ? "خرید" : "رزرو"}`,
              disabledConfirm: true,
              disabledReject: false,
              primaryAction: () => {},
              secondaryAction: () => cancelReserve(id),
            }
          : {
              disabled: false,
              isTwoBtn: true,
              textConfirmBtn: "پرداخت",
              textRejectBtn: `لغو ${isSell ? "خرید" : "رزرو"}`,
              primaryAction: () => payReserve(id),
              secondaryAction: () => cancelReserve(id),
            },

      "پرداخت شده":
        role === "seller"
          ? {
              isTwoBtn: false,
              textBtn: "ارسال شد",
              onClick: () => {
                selectedOrder.value = dashboard;
                showSendDialog.value = true;
              },
            }
          : {
              disabled: true,
              isTwoBtn: false,
              textBtn: "در انتظار ارسال کالا",
              onClick: () => {},
            },

      "کالا ارسال شد":
        role === "seller"
          ? {
              isTwoBtn: false,
              disabled: true,
              textBtn: "در انتظار دریافت کالا توسط مشتری",
              onClick: () => {},
            }
          : {
              isTwoBtn: false,
              textBtn: "تحویل گرفتم",
              onClick: () => borrow(id),
            },
      "کالا در دست مشتری":
        role === "seller"
          ? {
              isTwoBtn: false,
              disabled: false,
              textBtn: "کالا را تحویل گرفتم",
              onClick: () => productReturn(id),
            }
          : {
              disabled: getUnixDifferenceTimeFromNow(dashboard?.deadline) > 0,
              isTwoBtn: false,
              textBtn:
                getUnixDifferenceTimeFromNow(dashboard?.deadline) < 0
                  ? "مرجوع کالا"
                  : "لطفا در موعد مقرر تحویل دهید",
              onClick: () => {
                if (getUnixDifferenceTimeFromNow(dashboard?.deadline) < 0) {
                  selectedOrder.value = dashboard;
                  showReturnedDialog.value = true;
                }
              },
            },

      "کالا در دست فروشنده": {
        disabled: dashboard?.user_has_reviewed,
        isTwoBtn: false,
        textBtn:
          dashboard?.user_has_reviewed == false
            ? "ثبت نظر"
            : "معامله به پایان رسید",

        onClick: () => openSurveyDialog(id),
      },

      "تکمیل شده": {
        disabled: true,
        isTwoBtn: false,
        textBtn: "معامله به پایان رسید",
      },

      "کالا برگشت خورده": {
        disabled: true,
        isTwoBtn: false,
        textBtn: "کالا بازگشت خورد",
      },

      "لغو شده": {
        disabled: true,
        isTwoBtn: false,
        textBtn: "لغو شده",
        loading: true,
        onClick: () => {},
      },

      "رد شده": {
        disabled: true,
        isTwoBtn: false,
        textBtn: "رد شده",
        onClick: () => {},
      },
    };

    return (
      configs[dashboard.status] || {
        disabled: false,
        isTwoBtn: false,
        textBtn: "",
        onClick: () => {},
      }
    );
  };

  const updateStatus = (res, id) => {
    const newStatus = res.data?.data?.status ?? "نامشخص";

    Object.values(props.dashboards).forEach((list) => {
      const item = list.find((x) => x.id === id);
      if (item) item.status = newStatus;
    });
  };

  const confirmReserve = async (id) => {
    primaryLoading.value.id = id;
    primaryLoading.value.loading = true;

    const payload = { reservation_id: id };

    const res = await confirmReservation(postPrepare(payload));
    if (res.failed) return showErrorMessage(637);

    updateStatus(res, id);

    showMessage(res?.data?.message);

    primaryLoading.value.loading = false;
  };

  const rejectReserve = async (id) => {
    primaryLoading.value.id = id;
    primaryLoading.value.loading = true;

    const payload = { reservation_id: id };
    const res = await deletedReservation(postPrepare(payload));
    if (res.failed) return showErrorMessage(637);

    updateStatus(res, id);

    showMessage(res?.data?.message);

    primaryLoading.value.loading = false;
  };

  const cancelReserve = async (id) => {
    primaryLoading.value.id = id;
    primaryLoading.value.loading = true;

    const payload = { reservation_id: id };
    const res = await cancelReservation(postPrepare(payload));
    if (res.failed) return showErrorMessage(637);

    updateStatus(res, id);

    showMessage(res?.data?.message);

    primaryLoading.value.loading = false;
  };

  const payReserve = async (id) => {
    actionLoading.value.id = id;
    actionLoading.value.loading = true;

    const payload = { reservation_id: id };

    const res = await payReservation(postPrepare(payload));
    if (res.failed) return showErrorMessage(637);

    updateStatus(res, id);

    emit("getReservationAgain");

    window.open(res?.data?.action, "_self");

    showMessage(res?.data?.message);

    actionLoading.value.loading = false;
  };

  const borrow = async (id) => {
    actionLoading.value.id = id;
    actionLoading.value.loading = true;

    const payload = { reservation_id: id };
    const res = await borrowProduct(postPrepare(payload));
    if (res.failed) return showErrorMessage(637);

    updateStatus(res, id);

    showMessage(res?.data?.message);

    actionLoading.value.loading = false;
  };

  const productReturn = async (id) => {
    actionLoading.value.id = id;
    actionLoading.value.loading = true;

    const payload = { reservation_id: id };
    const res = await returnProduct(postPrepare(payload));
    if (res.failed) return showErrorMessage(637);

    updateStatus(res, id);

    showMessage(res?.data?.message);

    actionLoading.value.loading = false;
  };

  const isFormValid = computed(() => {
    const mainValid = model.desc?.trim() && model.feedback;

    const questionsValid = questions?.every((q) => {
      const value = model[`q_${q.id}`];

      return value?.trim();
    });

    return mainValid && questionsValid;
  });

  const { model, schema } = useGlobalSchema({
    feedback: {
      type: "form-rating",
      label: "امتیاز دهید",
      col: {
        cols: 12,
      },
      rules: [rules.required],
      required: true,
      backgroundColor: "white",
      variant: "outlined",
      labelClass: "mb-2",
      rounded: $display.smAndDown ? "12px" : "16px",
      height: "150px",
    },
    desc: {
      type: "form-text-area",
      label: "نظر خود را درباره سفارش ثبت کنید",
      col: {
        cols: 12,
      },
      rules: [rules.required],
      required: true,
      backgroundColor: "white",
      variant: "outlined",
      labelClass: "mb-2",
      rounded: $display.smAndDown ? "12px" : "16px",
      height: "150px",
    },
  });

  const ordersWithStatus = computed(() => {
    return (props.filteredOrders ?? []).map((dashboard) => {
      return {
        ...dashboard,
        statusConfig: statuses(dashboard),
      };
    });
  });

  let questions;

  const openSurveyDialog = async (id) => {
    if (!dashboard.value?.user_has_reviewed) return;
    actionLoading.value.id = id;
    actionLoading.value.loading = true;

    const payload = {
      reservation_id: id,
    };

    const res = await createQuestion(postPrepare(payload));

    if (res.failed) return showErrorMessage(637);

    questions = res?.data ?? [];

    questions.forEach((q) => {
      const fieldKey = `q_${q.id}`;
      model[fieldKey] = "";

      schema[fieldKey] = {
        type: "form-text-area",
        label: q.question,
        col: { cols: 12 },
        rules: [rules.required],
        required: true,
        backgroundColor: "white",
        variant: "outlined",
        class: "text-14",
      };
    });

    actionLoading.value.loading = false;
    showDialog.value = true;
  };

  const submit = async () => {
    loadingReserve.value = true;

    const payload = {
      reservation_id: actionLoading.value.id,
      general_review: {
        desc: model.desc,
        rate: model.feedback,
      },
      question_reviews: questions.map((q) => {
        return {
          desc: model[`q_${q.id}`],
          question_id: q.id,
        };
      }),
    };

    const res = await submitReviewQuestions(queryPrepare(payload));

    emit("getReservationAgain");

    if (res.failed) return showErrorMessage(637);

    showMessage(res?.data?.message);

    showDialog.value = false;

    loadingReserve.value = false;
  };
</script>
