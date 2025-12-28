<template>
  <base-skeleton
    v-if="loading"
    class="absolute inset-0 z-10 h-full w-full rounded-24"
  />
  <div v-else>
    <base-card
      :class="classCard"
      :height="height"
      :width="width"
      class="flex-col overflow-hidden bg-transparent"
    >
      <!-- متن -->
      <base-card-text class="position-relative comments-box !p-8 text-justify">
        <div class="quotation height-fix m-auto py-4">
          <p :class="classDesc" class="">
            {{ desc }}
          </p>
        </div>
      </base-card-text>
    </base-card>
    <!-- تصویر  -->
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
      <div class="mx-1">
        <h5 :class="classSubTitle"> {{ subTitle }} </h5>
      </div>
    </base-card-title>
  </div>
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
      default: "text-16",
    },
    //subtitle class
    classSubTitle: {
      type: String,
      default: "text-16",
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
    subTitle: {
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
    right: 3%;
    top: 0;
  }
  .comments-box .quotation::after {
    bottom: 0;
    left: 3%;
    transform: rotate(180deg);
  }
</style>
