<template>
  <base-card
    :class="classCard"
    :height="height"
    :width="width"
    class="overflow-hidden bg-white"
  >
    <base-card-title
      class="justify-text flex flex-1 flex-col items-center justify-center pt-6"
    >
      <base-img
        :src="img ? img : '/img/default.jpg'"
        :width="widthImg"
        :height="heightImg"
        class="rounded-full"
      />
      <div class="mx-1 pt-1">
        <h5 :class="classTitle"> {{ title }} </h5>
      </div>
    </base-card-title>
    <base-card-text class="position-relative comments-box !p-8 text-justify">
      <div class="quotation height-fix py-4">
        <p :class="classDesc" class="leading-5">
          {{ desc }}
        </p>
      </div>
    </base-card-text>
  </base-card>
</template>

<script setup>
  defineProps({
    height: {
      type: String,
      default: "378px",
    },
    //  card width
    width: {
      type: String,
      default: "295px",
    },
    // image height avatar
    heightImg: {
      type: String,
      default: "50px",
    },
    // image width avatar
    widthImg: {
      type: String,
      default: "50px",
    },
    //  card style
    classCard: {
      type: String,
      default: "border-primary rounded-24  pa-6",
    },
    //  title style
    classTitle: {
      type: String,
      default: "text-16 font-bold text-tertiary  expand-height",
    },
    //style description comment
    classDesc: {
      type: String,
      default: "font-regular text-14  text-tertiary leading-32  pt-7",
    },

    // image src avatar
    img: {
      type: String,
      default: "",
    },
    // description comment
    desc: {
      type: String,

      default: "",
    },
    // title right text
    title: {
      type: String,
      default: " ",
    },
  });
</script>

<style scoped lang="scss">
  .comments-box .quotation::before,
  .comments-box .quotation::after {
    content: "";
    background: url("/svg/quotation.svg");
    padding: 0 !important;
    width: 40px;
    height: 40px;
    background-repeat: no-repeat;
    position: absolute;
  }
  .comments-box .quotation::before {
    right: 7%;
    top: 95px;
  }
  .comments-box .quotation::after {
    bottom: 12px;
    left: 7%;
    transform: rotate(180deg);
  }
</style>
