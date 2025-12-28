<template>
  <nuxt-link :to="`/products/${code}/${slug}`" class="w-full">
    <div>
      <base-skeleton v-if="loading" width="100%" height="317px" class="m-2" />
      <div
        v-else
        class="rounded-16 border-4 border-white bg-white p-4 pb-4 transition-all duration-100 hover:border-primary"
        :class="contentClass"
        :style="{ width: width, height: height }"
      >
        <div
          v-if="isDeleteBtn"
          class="absolute right-[10%] top-0 z-1 -translate-y-1/2"
        >
          <base-btn
            variant="outlined"
            fit
            class="size-8 min-h-8 min-w-8 !rounded-8 bg-white p-0"
            :loading="deleteLoading"
            @click.prevent="deleteItem"
          >
            <nuxt-icon name="mdi:close" class="text-20" />
          </base-btn>
        </div>
        <div class="relative flex flex-col items-center justify-center">
          <div class="flex w-full gap-5">
            <div class="absolute right-1 top-1 gap-2">
              <div
                v-for="(color, index) in colors"
                :key="index"
                :style="{ backgroundColor: color.hex }"
                class="h-4 w-4 rounded-full"
              />
            </div>
            <base-img
              :src="image"
              contain
              width="125px"
              height="125px"
              class="mx-auto mb-4"
            />
          </div>
          <div v-if="onSale" class="absolute left-0 top-0">
            <base-img
              src="/svg/red-sale.svg"
              contain
              width="51px"
              height="51px"
              class="mb-4"
            />
          </div>

          <p
            class="line-clamp-3 h-14 w-full break-words text-justify text-12 font-normal text-dark-gray"
          >
            {{ title }}
          </p>
          <p class="mt-2 w-full text-right text-12 font-normal text-dark-gray">
            {{ sales }} فروش
          </p>

          <div class="mt-2 flex w-full flex-row items-center justify-between">
            <div class="flex w-full flex-row items-center gap-2 text-center">
              <base-img
                src="/svg/ic_round-star.svg"
                contain
                width="18px"
                max-height="18px"
                class=""
              />
              <p class="mt-1 text-12 font-normal"> {{ rating }} از ۵ </p>
            </div>

            <div
              v-show="onSale"
              class="flex h-6 w-10 items-center justify-center rounded-16 bg-tomato p-2 text-center"
            >
              <p class="text-sm text-white">{{ discountPercentage }}٪</p>
            </div>
          </div>

          <div class="w-full text-center">
            <p
              class="mt-1 text-12 font-normal text-dark-gray"
              :class="{ 'line-through': onSale }"
            >
              {{ onSale ? `${formatNumber(oldPrice)} تومان` : "&nbsp;" }}
            </p>

            <p class="mt-1 pb-4 text-16 font-normal text-dark-gray">
              <template v-if="newPrice || oldPrice">
                {{ onSale ? formatNumber(newPrice) : formatNumber(oldPrice) }}
                تومان
              </template>
              <template v-else> ناموجود </template>
            </p>
          </div>
        </div>
      </div>
    </div>
  </nuxt-link>
</template>

<script setup>
  const emit = defineEmits(["deleteItem"]);

  const props = defineProps({
    image: { type: String, required: true },
    onSale: { type: Boolean, required: true },
    title: { type: String, required: true },
    sales: { type: [Number, String], required: true },
    rating: { type: String, required: true },
    oldPrice: { type: String, required: true },
    newPrice: { type: String, required: true },
    width: { type: String, default: "auto" },
    height: { type: String, default: "auto" },
    colors: { type: Array, required: false, default: () => [] },
    loading: { type: Boolean, default: false },
    slug: { type: String, required: true },
    code: { type: String, required: true },
    isDeleteBtn: { type: Boolean, default: false },
    item: { type: Object, required: false, default: () => {} },
    deleteLoading: { type: Boolean, default: false },
    contentClass: { type: String, default: "" },
  });

  const discountPercentage = computed(() => {
    if (!props.oldPrice || !props.newPrice) return null;

    const original = parseFloat(props.oldPrice);
    const discounted = parseFloat(props.newPrice);

    if (original <= 0) return null;

    const discount = Math.round(((original - discounted) / original) * 100);

    return discount > 0 ? discount : null;
  });

  const deleteItem = () => {
    emit("deleteItem", props.item);
  };
</script>
