<template>
  <div class="gi-t-review-wrapper mt-[10px]">
    <div
      class="gi-t-review-item mb-[25px] border-b border-solid border-[#eee] pb-[25px]"
    >
      <nuxt-link v-if="hasTitle" :to="`/products/${mainReview?.product_code}`">
        <div class="gi-t-review-name mb-4 text-[16px] leading-[1.5] text-black">
          {{ mainReview?.product_name }}
        </div>
      </nuxt-link>
      <div class="mb-[15px] flex items-center">
        <div class="gi-t-review-avatar ml-[15px] shrink-0 grow-0 basis-[50px]">
          <img
            :src="mainReview?.created_by?.avatar || '/img/default.jpg'"
            alt="user"
            class="w-[50px] max-w-full rounded-full"
          />
        </div>
        <div class="gi-t-review-top flex flex-col">
          <div class="gi-t-review-name text-[15px] leading-[1.5] text-black">
            {{ mainReview?.created_by?.first_name }}
          </div>
          <div class="gi-t-review-rating mt-[5px]">
            <form-rating
              v-model="mainReview.rate"
              hideDetails
              size="sm"
              :readonly="true"
              disabled
            />
          </div>
        </div>
      </div>

      <div class="gi-t-review-content w-full">
        <div v-if="mainReview" class="mb-4">
          <div
            class="w-full text-[14px] font-normal text-[#777]"
            v-html="mainReview?.desc"
          />
        </div>

        <div v-if="qaReviews.length" class="space-y-3">
          <div
            v-for="qa in qaReviews"
            :key="qa.id"
            class="rounded-lg bg-primary/15 p-3"
          >
            <div class="mb-1 text-[14px] font-semibold text-black">
              {{ qa.question?.question }}
            </div>
            <div class="text-[13px] text-[#555]">
              {{ qa.desc }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  // const rating = defineModel("rating", {
  //   type: [Number, String],
  //   default: 0,
  // });

  const props = defineProps({
    review: {
      type: Array,
      default: () => [],
    },
    hasTitle: {
      type: Boolean,
      default: false,
    },
  });

  const mainReview = computed(() => props.review?.[0] || null);

  const qaReviews = computed(
    () => props.review?.slice(1).filter((item) => item.question) || [],
  );
</script>
