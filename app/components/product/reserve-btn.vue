<template>
  <div>
    <form-container v-if="!isReserved" ref="formRef">
      <form-base :model="model" :schema="schema" @btnClick="submit" />
    </form-container>
  </div>
</template>

<script setup>
  import { useGlobalSchema } from "@/composables/models/globalSchema";
  import { useReserveApi } from "@/composables/models/reserve/api";
  import { useUserStore } from "../../stores/user";

  const props = defineProps({
    id: {
      type: [String, Number],
      required: true,
    },
    isReserved: {
      type: Boolean,
      default: false,
    },
    dailyRentPrice: {
      type: [String, Number],
      default: "",
    },
  });

  const router = useRouter();
  const route = useRoute();
  const { reserveProduct, loadingReserve } = useReserveApi();

  const formRef = ref(null);
  const userStore = useUserStore();

  const days = computed(() =>
    Array.from({ length: 7 }, (_, i) => {
      const dayCount = i + 1;
      const dailyPrice = Number(props.dailyRentPrice);
      const price = dailyPrice * dayCount;

      return {
        id: dayCount,
        title:
          dailyPrice > 0
            ? `${dayCount} روز - ${price.toLocaleString()} تومان`
            : `${dayCount} روز`,
      };
    }),
  );

  const { model, schema, reset } = useGlobalSchema({
    days: {
      type: "form-auto-complete",
      items: days,
      variant: "outlined",
      rules: [rules.required],
      isOuterBtn: true,
      itemText: "title",
      itemValue: "id",
      btnText: "رزرو",
      btnClass: "!text-white !px-12",
      initValue: 1,
      btnAttrs: {
        loading: computed(() => loadingReserve.value),
      },
      col: { cols: 12 },
    },
  });

  const submit = async () => {
    if (!userStore.isLoggedIn) {
      router.push({ path: "/login", query: { from: route.path } });

      return showMessage(1019);
    }

    if (!formRef.value.validate()) return showErrorMessage(600);
    const data = { ...model, product_id: props.id };

    const res = await reserveProduct(data);

    if (res.failed) return showErrorMessage(637);

    reset();

    router.push("/panel/order");
  };
</script>
