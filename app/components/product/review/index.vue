<template>
  <div class="flex flex-col">
    <div class="mb-6 flex flex-1 items-center justify-between">
      <elements-heading-item-1
        title="نظرات کاربران"
        titleClass="md:text-20 text-16 font-bold text-dark-gray "
      />
      <base-btn
        class="h-[48px] rounded-12 bg-primary p-2 text-white"
        @click="showDialog"
      >
        <div class="flex items-end justify-center">
          <nuxt-icon name="mdi-plus" size="16" />
          <span class="px-1 text-16">
            {{ $display.mdAndUp ? "دیدگاه خود را ثبت کنید " : "ثبت دیدگاه " }}
          </span>
        </div>
      </base-btn>
      <product-review-dialog
        v-if="showCommentDialog"
        v-model="showCommentDialog"
        :product="product"
        @getList="getReviewProduct"
      />
    </div>
    <pre />
    <base-scroll-infinite
      :loading="loading"
      class="reviews-wrapper p-4"
      @getNextPage="getNextPage"
    >
      <div class="reviews-container">
        <template v-if="infiniteItems?.length">
          <elements-text-box-item-7
            v-for="(review, index) in infiniteItems"
            :key="index"
            :title="review.create_by?.full_name"
            :desc="review.desc"
            :rating="review.rate"
            :date="review?.created_at"
            widthImg="45px"
            heightImg="45px"
            class="pa-4 mb-6"
            classDate="text-12 font-normal"
            classDesc=" text-12 font-normal md:line-40 line-32"
            classTitle="md:text-16 text-14 font-bold "
            classCard="class-review rounded-16 "
          />
        </template>
        <base-no-item v-else />
      </div>
    </base-scroll-infinite>
  </div>
</template>

<script setup>
  import { useServices } from "@/services";
  import { useUserStore } from "@/stores/user";

  defineProps({
    product: { type: Object, default: () => {} },
  });

  const showCommentDialog = ref(false);
  const userStore = useUserStore();
  const route = useRoute();

  const services = useServices();

  const { infiniteItems, loadMore, loading } = useInfiniteList((params) =>
    services.review.getReviewProduct(route.params.slug, params),
  );

  const showDialog = () => {
    console.log(userStore?.user?.id);
    if (!userStore?.user?.id) {
      toast.info("لطفا ابتدا وارد حساب کاربری خود شوید.");

      return;
    }

    showCommentDialog.value = true;
  };

  const getNextPage = async () => {
    loadMore();
    console.log("load more");
  };

  loadMore();
</script>

<style scoped lang="scss">
  .class-review {
    background-color: transparent;

    box-shadow: 0px 12px 12px 0px #0000000e;
  }
  .reviews-wrapper {
    max-height: 400px;
    overflow-y: auto;
    direction: ltr;

    .reviews-container {
      direction: rtl;
    }

    &::-webkit-scrollbar {
      width: 8px;
      min-width: 5px;
    }

    &::-webkit-scrollbar-track {
      background: #fcfcfc !important;
      border-radius: 4px !important;
      box-shadow: 5px 5px 5px 6px rgba(0, 0, 0, 0.1) !important;
    }
    &::-webkit-scrollbar-thumb {
      background: var(--primary);
      border-radius: 4px;
      border: 2px solid rgba(0, 0, 0, 0.1);

      &:hover {
        background: #003b69;
      }
    }
  }
</style>
