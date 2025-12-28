<template>
  <base-skeleton v-if="loading" height="400px" class="rounded-12" />
  <base-card
    v-else
    :class="classCard"
    :height="height"
    :width="width"
    class="overflow-hidden bg-white"
  >
    <base-card-title
      class="justify-text flex flex-1 flex-col items-center justify-center"
    >
      <base-img
        :src="img ? img : '/img/default.jpg'"
        :width="widthImg"
        :maxHeight="heightImg"
        :maxWidth="widthImg"
        class="rounded-full"
        :aspectRatio="1 / 1"
        cover
      />
      <div class="pt-2 text-center">
        <h5 :class="classTitle"> {{ title }} </h5>
      </div>
    </base-card-title>
    <base-card-text class="comments-box !py-14">
      <div class="height-fix quotation relative my-auto">
        <p :class="classDesc" class="line-clamp-5 leading-5">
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
      default: "60px",
    },
    // image width avatar
    widthImg: {
      type: String,
      default: "60px",
    },
    //  card style
    classCard: {
      type: String,
      default: "border-primary rounded-24  py-6 px-5",
    },
    //  title style
    classTitle: {
      type: String,
      default:
        "text-12/16 md:text-16/24 font-semibold text-dark-gray expand-height",
    },
    //style description comment
    classDesc: {
      type: String,
      default: "text-12/21 md:text-14/32 text-dark-gray",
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
    // loading
    loading: {
      type: Boolean,
      default: false,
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
    @apply -top-3 right-0 -translate-y-full translate-x-1/2;
  }
  .comments-box .quotation::after {
    @apply -bottom-2 left-0 -translate-x-1/2 translate-y-full rotate-180;
  }
</style>
