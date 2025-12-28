<template>
  <nuxt-layout>
    <base-row no-gutters align="center" justify="center" class="h-full">
      <base-col
        cols="12"
        md="6"
        class="flex flex-col items-center justify-center"
      >
        <base-img
          src="/svg/logo.webp"
          contain
          width="200px"
          max-height="80"
          class="mx-auto mb-4"
        />
        <div
          v-if="error.statusCode === 404"
          class="mb-4 text-center text-32 font-semibold"
        >
          {{ pageNotFound }}
        </div>
        <div
          v-else-if="error.statusCode === 500"
          class="mb-4 text-32 font-semibold"
        >
          {{ internalError }} - {{ error?.message ?? error }}
        </div>
        <div v-else class="mb-4 text-32 font-semibold">
          {{ otherError }}
        </div>
        <base-btn
          size="lg"
          elevation="0"
          color="primary"
          class="mb-4 rounded"
          to="/"
        >
          صفحه اصلی
        </base-btn>
      </base-col>
      <base-col
        cols="12"
        md="6"
        class="flex items-center justify-center p-16 pt-5"
      >
        <base-img
          v-if="error.statusCode === 404"
          src="/svg/404.svg"
          max-height="400"
        />
        <base-img
          v-else-if="error.statusCode === 500"
          src="/svg/500.svg"
          max-height="400"
        />
        <base-img v-else src="/svg/404.svg" max-height="400" />
      </base-col>
    </base-row>
  </nuxt-layout>
</template>

<script setup>
  import { Constants } from "./constants/global-constants";

  const props = defineProps({
    error: {
      type: Object,
      default: null,
    },
  });

  const { clear } = useLoadingIndicator();

  const route = useRoute();

  const pageNotFound = ref("صفحه مورد نظر یافت نشد");
  const internalError = ref("500");
  const otherError = ref("An error occurred");

  useHead(() => ({
    title:
      props.error?.statusCode === 404 ? pageNotFound.value : otherError.value,
    meta: [
      {
        hid: "description",
        name: "description",
        content: "صفحه مورد نظر پیدا نشد",
      },
      {
        hid: "robots",
        name: "robots",
        content:
          props.error?.statusCode === 404
            ? "noindex, nofollow"
            : "index, follow",
      },
    ],
    link: [
      {
        hid: "canonical",
        rel: "canonical",
        href: Constants.WEBSITE_URL + (route?.fullPath || "/"),
      },
    ],
  }));

  onMounted(() => {
    clear();
  });
</script>
