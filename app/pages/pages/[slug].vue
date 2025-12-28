<template>
  <div class="privacy-page global-breakpoint">
    <div class="background-privacy">
      <template v-if="loadingPage">
        <base-skeleton height="20px" width="100px" />
        <base-skeleton height="20px" class="m-1" />
        <base-skeleton height="20px" class="m-1" />
        <base-skeleton height="20px" class="mx-1" />
      </template>

      <elements-text-box-item-5
        v-else
        :title="page?.name"
        :subTitle="page?.desc"
        isNoGutters
        titleClass="font-extrablack text-primary mb-5 sm:mb-10 text-20 sm:text-[48px] mx-auto text-center"
        subTitleClass="text-12 sm:text-14 font-normal leading-32 dark-text-black text sm:mx-16"
        class="lg:mx-300 mx-4 pt-16 sm:mx-16"
      />
    </div>
  </div>
</template>

<script setup>
  import { usePageApi } from "@/composables/models/page/api";
  import { useRoute } from "vue-router";

  const route = useRoute();

  const { getPage, page, loadingPage } = usePageApi();

  getPage(route.params.slug);
</script>

<style lang="scss">
  .style-desc {
    & * {
      font-family: var(--base-font-family) !important;
    }

    img {
      max-width: 80% !important;
      height: unset !important;
    }
  }

  .skeleton-title {
    width: 40%;
  }

  .skeleton-content {
    width: 85%;
  }
</style>

<style lang="scss" scoped>
  @use "@/assets/css/global.scss";

  .min-height {
    min-height: 80vh;
  }

  .privacy-page {
    .background-privacy {
      @include global.radial-bg(0.3, 0.3, 80%, 700%);
    }
  }

  @media screen and (min-width: 960px) {
    .mt-md-150 {
      margin-top: 150px !important;
    }
  }
</style>
