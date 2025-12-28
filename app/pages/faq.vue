<template>
  <div>
    <h1 class="my-10 text-center text-24 font-bold">سوالات متداول</h1>
    <div
      v-if="loadingFaq && !faqs?.length"
      class="pt-md-70 mx-auto max-w-[1090px] pb-3 pt-16"
    >
      <base-row>
        <base-col v-for="i in 6" :key="i" cols="12" sm="6">
          <base-skeleton height="50px" width="100%" class="mb-3 !rounded-8" />
        </base-col>
      </base-row>
    </div>
    <div
      v-else-if="faqs?.length"
      class="mx-auto max-w-full sm:max-w-[600px] md:max-w-[900px] lg:max-w-[1200px]"
    >
      <base-row>
        <base-col v-for="(faq, i) in faqs" :key="'faq' + i" cols="12" sm="6">
          <base-collapse-card
            color="black"
            class="mb-5 rounded-6 border-2 border-primary"
            showIcon
          >
            <template #title>
              <small class="pr-4">
                {{ faq.question }}
              </small>
            </template>
            <div :key="index" class="no-decoration text-dark-gray">
              <span
                class="align-center expand-width flex cursor-pointer px-4 pb-2"
              >
                <p class="text-sm-14 line-32 py-1 text-12 font-normal">
                  {{ faq?.response || faq?.desc }}
                </p>
              </span>
            </div>
          </base-collapse-card>
        </base-col>
      </base-row>
    </div>
    <base-no-item v-else class="my-40" />
  </div>
</template>

<script setup>
  import { useFaqApi } from "@/composables/models/faq/api";

  const { getAllFaqs, faqs, loadingFaq } = useFaqApi();

  getAllFaqs();
</script>
