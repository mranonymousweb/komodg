<template>
  <base-card
    :class="
      customClass ? 'border border-light-gray-2' : 'border !border-primary'
    "
    class="flex w-full items-center rounded-lg p-0"
  >
    <base-row
      no-gutters
      class="flex h-full w-full items-center justify-between p-1"
      :class="contentClass"
    >
      <base-col cols="4" class="flex items-center justify-center">
        <base-btn
          variant="text"
          circle
          size="sm"
          class="rounded-8 p-0 text-center text-dark-gray"
          :disabled="isIncreaseDisabled"
          @click.prevent="incrementQuantity"
        >
          <nuxt-icon size="sizeIcon" :color="buttonColor" name="mdi:plus" />
        </base-btn>
      </base-col>
      <base-col cols="4" class="flex items-center justify-center">
        <span
          :class="customClass ? 'text-black' : 'text-primary'"
          class="text-14 font-bold md:text-16"
        >
          {{ vModel }} {{ postfix }}
        </span>
      </base-col>
      <base-col cols="4" class="flex items-center justify-center p-0">
        <base-btn
          variant="text"
          circle
          size="sm"
          class="rounded-8 p-0 text-center text-dark-gray"
          :disabled="isDecreaseDisabled"
          @click.prevent="decrementQuantity"
        >
          <nuxt-icon
            :size="sizeIcon"
            :class="
              shouldUpdateCart && vModel == 1 ? 'text-error' : 'text-primary'
            "
            :name="
              shouldUpdateCart && vModel == 1
                ? 'mdi:trash-can-outline'
                : 'mdi:minus'
            "
          />
        </base-btn>
      </base-col>
    </base-row>
  </base-card>
</template>

<script setup>
  import { useCartStore } from "@/stores/cart";

  const vModel = defineModel({
    type: Number,
    default: 1,
  });

  const emit = defineEmits(["getCart"]);

  const props = defineProps({
    customClass: {
      type: Boolean,
      default: false,
    },
    variant: {
      type: Object,
      required: true,
    },
    sizeIcon: {
      type: String,
      default: "16",
    },
    postfix: {
      type: String,
      default: "",
    },
    isGetVariantCount: {
      type: Boolean,
      default: false,
    },
    shouldUpdateCart: {
      type: Boolean,
      default: false,
    },
  });

  const cartStore = useCartStore();
  const timeOutId = ref(null);

  const isIncreaseDisabled = computed(() => {
    return cartStore?.loading || props.variant?.quantity <= vModel.value;
  });

  const isDecreaseDisabled = computed(() => {
    return (
      cartStore?.loading ||
      vModel.value < 1 ||
      (!props.shouldUpdateCart && vModel.value <= 1)
    );
  });

  const buttonColor = computed(() => {
    return props.customClass ? "var(--black)" : "var(--primary)";
  });

  const incrementQuantity = async () => {
    if (isIncreaseDisabled.value) return;
    vModel.value++;

    if (!props.shouldUpdateCart) return;
    await updateCart();
  };

  const decrementQuantity = async () => {
    if (isDecreaseDisabled.value) return;

    vModel.value--;

    if (!props.shouldUpdateCart) return;

    if (vModel.value <= 1) {
      clearTimeout(timeOutId.value);
      await remove();

      return;
    }

    await updateCart();
  };

  const updateCart = async () => {
    clearTimeout(timeOutId.value);
    timeOutId.value = setTimeout(async () => {
      try {
        await cartStore.addOrSet({
          variant: props.variant,
          count: vModel.value ?? 0,
        });
        // Show success message
        toast.success("تعداد با موفقیت ویرایش شد");
      } catch (error) {
        // Handle error
        showError(error);
      } finally {
        emit("getCart");
      }
    }, 1000);
  };

  const remove = async () => {
    try {
      await cartStore.addOrSet({
        variant: props.variant,
        count: "0",
      });
      // Show success message
      toast.success("با موفقیت حذف شد");
    } catch (error) {
      // Handle error
      showError(error);
    } finally {
      emit("getCart");
    }
  };

  const getVariantCount = async () => {
    const res = await cartStore.getProductCartCount(props.variant?.id);

    vModel.value = res;

    return res;
  };

  watch(
    () => props.variant?.id,
    () => {
      getVariantCount();
    },
  );

  onMounted(() => {
    if (props.isGetVariantCount) getVariantCount();
  });
</script>

<style scoped lang="scss">
  .border-primary {
    border: 1px solid var(--primary);
  }
</style>
