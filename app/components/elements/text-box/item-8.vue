<template>
  <div>
    <base-row
      no-gutters
      class="back-style items-center !transition-all duration-300"
    >
      <base-col cols="1" md="2">
        <div
          class="img-background flex h-[40px] w-[40px] items-center justify-center md:h-full md:w-full"
        >
          <base-img
            :src="src"
            contain
            :aspect-ratio="1 / 1"
            height="100%"
            width="100%"
            class="m-2"
          />
        </div>
      </base-col>
      <base-col cols="11" md="10" class="pr-6 md:pr-2">
        <p class="text-14 font-bold text-primary md:text-20">
          {{ title }}
        </p>
      </base-col>
      <base-col cols="12">
        <p class="text-justify text-14 font-normal leading-[30px]">
          {{ desc }}
        </p>
      </base-col>
    </base-row>
  </div>
</template>

<script setup>
  defineProps({
    /**
     * title text of element
     */
    title: {
      type: String,
      default: null,
    },
    src: {
      type: String,
      default: null,
    },
    desc: {
      type: String,
      default: null,
    },
  });
</script>

<style lang="scss" scoped>
  .img-background {
    background-image: url("/svg/qms-img-item.svg");
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
  }
  .back-style {
    background: radial-gradient(
      50% 50% at 50% 50%,
      rgba(216, 223, 255, 0.6) 0%,
      rgba(216, 223, 255, 0) 100%
    );
  }
  .back-style:hover {
    background: radial-gradient(
      50% 50% at 50% 50%,
      rgba(255, 192, 80, 0.3) 0%,
      rgba(255, 192, 80, 0) 100%
    );
  }
</style>
