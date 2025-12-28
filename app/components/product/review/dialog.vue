<template>
  <base-dialog
    v-model="vModel"
    :fullscreen="$display.xsAndDown"
    contentClass="w-[500px]"
    class="rounded-lg"
  >
    <base-card class="text-center">
      <base-card-title class="justify-between !p-0">
        <p class="text-16 font-bold">
          {{ comment ? "ویرایش نظر" : "ثبت نظر" }}
        </p>
        <nuxt-icon color="black" name="mdi:close" @click="vModel = false" />
      </base-card-title>
      <base-card-text class="!p-0">
        <form-container ref="form">
          <base-row no-gutters class="items-center !p-0">
            <base-col
              sm="6"
              cols="12"
              class="flex items-center justify-start gap-2"
            >
              <div>
                <base-img height="64px" width="63px" :src="product.image" />
              </div>

              <p class="text-justify text-14 font-bold">{{ product.name }}</p>
            </base-col>

            <base-col
              sm="6"
              cols="12"
              class="flex flex-col items-end justify-end"
            >
              <small class="text-14">به این کالا امتیاز دهید.</small>

              <form-rating
                :length="5"
                size="md"
                class="!mb-0 !pb-0"
                color="yellow"
                :v-model="rate"
              />
            </base-col>
          </base-row>
          <div class="my-3 h-[1px] w-full bg-light-gray" />
          <form-base class="pa-0" :model="model" :schema="schema" />
        </form-container>
        <base-row no-gutters class="items-baseline">
          <base-col md="8" sm="6" cols="12" class="text-right">
            <p class="text-10 text-dark-gray">
              ثبت نظر به منزله موافقت با
              <nuxt-link
                class="mx-1 font-bold"
                to="/pages/privacy-policy"
                target="_blank"
                >قوانین انتشار نظر</nuxt-link
              >می‌باشد.
            </p>
          </base-col>
          <base-col md="4" sm="6" cols="12">
            <base-btn
              block
              dark
              large
              :loading="loadingReview"
              class="mt-4 rounded-12 bg-primary"
              elevation="0"
              @click="submit"
            >
              {{ comment ? "ویرایش نظر" : "ثبت نظر" }}
            </base-btn>
          </base-col>
        </base-row>
      </base-card-text>
    </base-card>
  </base-dialog>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useReviewApi } from "@/composables/models/review/api";
  import { useUserStore } from "@/stores/user";

  const vModel = defineModel({ type: Object, required: true });

  const props = defineProps({
    product: {
      type: Object,
      default: () => {},
    },
    comment: {
      type: Object,
      default: () => {},
    },
    // value: {
    //   type: Boolean,
    //   required: true,
    // },
  });

  const userStore = useUserStore();
  const { createTypeReview, loadingReview } = useReviewApi();

  const rate = ref(0);
  const form = ref(null);

  const { model, schema } = useGlobalSchema({
    desc: {
      type: "form-text-area",
      placeholder: "نظر خود را در مورد این کالا بنویسید.",
      backgroundColor: "white",
      height: "150px",
      class: "pa-1",
      col: { cols: 12 },
    },
  });

  const submit = async () => {
    if (!form.value.validate()) showErrorMessage(600);
    console.log("model.desc", model.desc);

    const data = postPrepare({
      model_id: props.product.id,
      create_by: userStore.user?.id,
      desc: model.desc,
      rate: rate.value,
    });

    const response = await createTypeReview(data, "product");
    if (response?.failed) return;
    vModel.value = false;
  };
</script>
