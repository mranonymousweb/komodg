<template>
  <form-container ref="form">
    <form-base :model="model" :schema="schema" />
    <div class="gi-ratting-form flex justify-end">
      <base-btn
        type="submit"
        class="gi-btn-2 rounded-[5px] bg-[#5caf90] px-[15px] py-[10px] text-center text-[14px] font-medium text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-[#4b5966] hover:text-[#fff]"
        value="Submit"
        :loading="loadingReview"
        @click="submit"
      >
        ثبت
      </base-btn>
    </div>
  </form-container>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useReviewApi } from "@/composables/models/review/api";
  import { useUserStore } from "@/stores/user";

  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////

  const props = defineProps({
    productId: {
      type: String,
      default: "",
    },
  });

  ///// refs /////
  const { createTypeReview, loadingReview } = useReviewApi();
  const form = ref(null);

  const userStore = useUserStore();

  const { model, schema } = useGlobalSchema({
    rating: {
      type: "form-rating",
      label: "امتیاز:",
      backgroundColor: "white",
      rules: [rules.required],
      rounded: "8px",

      col: { cols: 12 },
    },
    fullName: {
      type: "form-text-field",
      placeholder: "نام و نام خانوادگی",
      variant: "outlined",
      rules: [rules.required, rules.persian_string],
      col: { cols: 12 },
      height: "50px",
      rounded: "8px",
    },
    email: {
      type: "form-text-field",
      placeholder: "ایمیل خود را وارد کنید.",
      variant: "outlined",
      rules: [rules.required, rules.email],
      col: { cols: 12 },
      height: "50px",
      rounded: "8px",
    },
    comment: {
      type: "form-text-area",
      placeholder: "نظر خود را بنویسید.",
      backgroundColor: "white",
      variant: "outlined",
      rules: [rules.required],
      col: { cols: 12 },
      rounded: "8px",
    },
  });

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  const submit = async () => {
    console.log("hi", model.email);
    if (!form.value.validate()) {
      showErrorMessage(600);

      return;
    }

    const data = postPrepare({
      product_id: props.productId,
      create_by: userStore.user?.id,
      desc: model.comment,
      rate: model.rating,
      email: model.email,
      fullName: model.fullName,
    });

    const response = await createTypeReview(data, "product");
    if (response?.failed) return;
  };

  ///// watchers /////

  ///// lifecycle /////
</script>
