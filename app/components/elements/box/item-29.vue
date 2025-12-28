<template>
  <div class="box-item-29" :class="contentClassComputed">
    <elements-text-box-item-5
      v-for="item in items"
      :key="item?.title"
      :title="item?.title"
      :subTitle="item?.subTitle"
      horizontal
      noGutters
      titleClass="font-semibold text-14"
      subTitleClass="font-normal text-14"
      class="mb-4"
    />

    <base-btn :class="btnClassComputed" :to="to"> جزئیات سفارش </base-btn>
  </div>
</template>

<script setup>
  import moment from "jalali-moment";

  ///// imports /////

  ///// page meta /////

  ///// props/emits /////
  const props = defineProps({
    transactionId: {
      type: String,
      default: "-",
    },
    date: {
      type: String,
      default: "-",
    },
    price: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      default: "-",
    },
    contentClass: {
      type: String,
      default: "",
    },
    to: {
      type: String,
      default: "",
    },
    btnClass: {
      type: String,
      default: "",
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////
  const items = computed(() => {
    return [
      { title: "کد  سفارش", subTitle: props.transactionId },
      { title: "تاریخ ثبت", subTitle: dateComputed.value },
      { title: "مبلغ", subTitle: props.price },
      { title: "وضعیت", subTitle: props.status },
    ];
  });

  const contentClassComputed = computed(() => {
    return twMerge("rounded-16 bg-white px-4 py-6", props.contentClass);
  });

  const dateComputed = computed(() => {
    return moment(props.date).format("YYYY/MM/DD");
  });

  const btnClassComputed = computed(() => {
    return twMerge(
      "rounded-12 text-white bg-primary py-3 px-10 w-full",
      props.btnClass,
    );
  });

  ///// watchers /////

  ///// functions /////

  ///// lifecycle /////
</script>
