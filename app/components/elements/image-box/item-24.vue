<template>
  <elements-image-box-item-18
    :title="title"
    :subTitle="subTitle"
    :img="img"
    :horizontal="$display.mdAndUp"
    isNoGutters
    colText="flex flex-col justify-center md:pe-16 md:p-16 md:ps-10 lg:ps-0"
    textContentClass="md:max-w-[424px]"
    titleClass="leading-[40px] text-center md:text-start text-primary font-black text-20 md:text-32 mb-4 md:mb-[26px]"
    subTitleClass="text-14 md:text-16 text-center md:text-start leading-24 text-dark-gray mb-4 md:mb-10"
    :imgMaxHeight="$display.mdAndUp ? '414px' : '303px'"
    :imgMaxWidth="$display.mdAndUp ? '394px' : '290px'"
    :imgAspectRatio="$display.mdAndUp ? 394 / 414 : 290 / 303"
    :imgClass="`mx-auto mt-6 md:mt-auto z-1 relative !overflow-visible md:translate-y-3  ${beforeImg}`"
    inverted
    :loading="loading"
    class="overflow-hidden md:rounded-16 md:bg-white lg:ps-[136px]"
    :class="`${afterImg} relative`"
  >
    <div class="flex justify-center gap-4 md:justify-start lg:gap-7">
      <base-btn
        class="w-full max-w-[198px] flex-1 rounded-12 bg-primary py-[15px] text-justify text-14 font-semibold text-white md:w-full md:flex-initial md:rounded-16 md:px-6 md:text-16"
      >
        ثبت درخواست
      </base-btn>
      <base-btn
        variant="outlined"
        class="max-w-[198px] flex-1 rounded-12 py-[15px] text-justify text-14 font-semibold md:w-full md:flex-initial md:rounded-16 md:px-6 md:text-16"
      >
        درخواست مشاوره
      </base-btn>
    </div>
  </elements-image-box-item-18>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    title: {
      type: String,
      required: true,
    },
    subTitle: {
      type: String,
      required: true,
    },
    img: {
      type: String,
      required: true,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  ///// refs /////
  const beforeImg =
    "before:bg-[url('/img/hr/submit-box/before.svg')] sm:before:bg-[url()] md:before:bg-[url('/img/hr/submit-box/before.svg')] before:absolute before:top-0 lg:before:top-auto lg:before:bottom-[163px] before:-right-[120px] lg:before:-right-[363px] before:h-full before:w-[500px] lg:before:h-[200px] before:bg-no-repeat before:-rotate-[10deg]";

  const afterImg =
    "md:after:bg-[url('/img/hr/submit-box/after.svg')] md:after:absolute md:after:top-0 md:after:left-0 md:after:size-full md:after:bg-repeat-y z-[-1]";

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
