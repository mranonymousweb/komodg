<template>
  <base-row v-if="loading" class="w-full">
    <base-col cols="12" md="6" class="order-2 flex flex-col gap-4 md:order-1">
      <base-skeleton width="50%" height="40px" class="!rounded-12" />
      <base-skeleton height="" class="min-h-[100px] flex-1 !rounded-12" />
      <div class="flex items-center justify-center gap-4">
        <base-skeleton width="" height="48px" class="flex-1 !rounded-12" />
        <base-skeleton width="" height="48px" class="flex-1 !rounded-12" />
      </div>
    </base-col>
    <base-col
      cols="12"
      md="6"
      class="order-1 flex items-center justify-center md:order-2"
    >
      <base-skeleton width="250px" height="250px" class="!rounded-full" />
    </base-col>
  </base-row>
  <section v-else class="heading">
    <base-row class="back-color justify-center">
      <base-col
        cols="12"
        :md="imgAddress ? 7 : 12"
        class="pt-0 sm:pt-3 md:!pl-12"
        :class="flexClass"
        order="2"
        order-md="1"
      >
        <div class="mb-2 text-center text-dark-gray sm:mb-6 md:text-start">
          <b :class="titleClass">
            {{ title }}
          </b>
        </div>
        <p
          class="text-12 leading-24 text-dark-gray sm:text-16 md:mb-9"
          :class="[
            !textCenter ? 'text-start' : 'text-center',
            !textCenter ? 'md:text-justify' : '',
          ]"
        >
          {{ text }}
        </p>
        <slot />
      </base-col>
      <base-col
        v-if="imgAddress"
        class="img-contain flex items-center justify-center pb-0 sm:pb-3 sm:pr-12"
        md="5"
        cols="12"
        order="1"
        order-md="2"
      >
        <base-img
          :max-width="imgWidth"
          class="img mb-7 sm:mb-0"
          :src="imgAddress"
          imgClass="!mr-auto !ml-0"
        />
      </base-col>
    </base-row>
  </section>
</template>

<script setup>
  defineProps({
    /**
     * this is title
     */
    title: {
      type: String,
      required: true,
    },

    /**
     * titleClass class for title
     */
    titleClass: {
      type: String,
      default: "text-20 sm:text-32 font-extrabold leading-32",
    },

    /**
     * flexClass class for title
     */
    flexClass: {
      type: String,
      default: "flex justify-center flex-col",
    },

    /**
     * this is desc subtitle
     */
    text: {
      type: String,
      required: true,
    },

    /**
     * image address
     */
    imgAddress: {
      type: String,
      required: true,
    },

    /**
     * image  max-width
     */
    imgWidth: {
      type: String,
      default: "350px",
    },

    /**
     * fot justify of desc text
     */
    textCenter: {
      type: Boolean,
      default: false,
    },
    /**
     * loading of component
     */
    loading: {
      type: Boolean,
      default: false,
    },
  });
</script>

<style scoped lang="scss">
  form .button {
    padding: 5px 20px;
    border-radius: 10px;
  }
  @media (max-width: 600px) {
    .heading .img {
      max-width: 250px;
    }
  }
</style>
