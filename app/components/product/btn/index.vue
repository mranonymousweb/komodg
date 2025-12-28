<template>
  <div class="flex gap-2">
    <product-call-dialog v-model="showCellphoneDialog" :cellphone="tel" />
    <base-btn
      variant="solid"
      class="rounded-md bg-primary px-4 py-1 text-white"
      :class="isButtonFullWidth && 'flex-1'"
      :square="!isButtonFullWidth"
      :loading="loadingConversation"
      @click="handleChat"
    >
      <div
        class="text-center"
        :class="isButtonFullWidth && 'flex items-center gap-1'"
      >
        <nuxt-icon name="mdi:chat" class="mx-auto text-24" />
        <span class="text-14">چت</span>
      </div>
    </base-btn>
    <base-btn
      variant="solid"
      :disabled="hasCall"
      class="rounded-md bg-primary px-4 py-1 text-white"
      :class="isButtonFullWidth && 'flex-1'"
      :square="!isButtonFullWidth"
      @click="showCellphoneDialog = true"
    >
      <div
        class="text-center"
        :class="isButtonFullWidth && 'flex items-center gap-1'"
      >
        <nuxt-icon name="mdi:phone" class="mx-auto text-24" />
        <span class="text-14">تماس</span>
      </div>
    </base-btn>
    <base-btn
      variant="solid"
      class="rounded-md bg-primary px-4 py-1 text-white"
      :class="isButtonFullWidth && 'flex-1'"
      :square="!isButtonFullWidth"
      :loading="loadingReserve"
      :disabled="!isBuyable || isReserved"
      @click="submit"
    >
      <div
        class="text-center"
        :class="isButtonFullWidth && 'flex items-center gap-1'"
      >
        <nuxt-icon name="mdi-basket" class="mx-auto text-24" />

        <span class="text-14">{{ isBuyable ? "خرید" : "غیر قابل فروش" }}</span>
      </div>
    </base-btn>

    <base-dialog v-model="showDialog" class="p-0">
      <div class="mb-4 flex items-center justify-between">
        <p class="text-16 text-black">ایجاد چت با {{ userName }}</p>
        <nuxt-icon
          class="cursor-pointer !p-0"
          color="black"
          name="mdi:close"
          size="25"
          @click="showDialog = false"
        />
      </div>
      <form-container ref="formRef" class="w-full">
        <form-text-area
          v-model="firstMessage"
          placeholder="اولین پیام خودت رو اینجا بنویس..."
          class="w-full rounded border"
          rows="3"
        />
        <div class="mt-4 flex items-center justify-end">
          <base-btn
            class="text-white"
            :loading="loadingConversation"
            @click="goToChat"
            >ارسال پیام
          </base-btn>
        </div>
      </form-container>
    </base-dialog>
  </div>
</template>

<script setup>
  import { useRouter } from "vue-router";
  import { useUserStore } from "@/stores/user";
  import { useConversationApi } from "@@/layers/chat/composables/models/conversation/api";
  import { useReserveApi } from "@/composables/models/reserve/api";

  const props = defineProps({
    tel: { type: String, default: "" },
    productId: { type: String, default: "" },
    userName: { type: String, default: "" },
    userId: { type: String, default: "" },
    hasCall: { type: Boolean, default: false },
    isBuyable: { type: Boolean, default: false },
    isReserved: { type: Boolean, default: false },
    userConversation: { type: Object, default: () => ({}) },
    isButtonFullWidth: {
      type: Boolean,
      default: false,
    },
  });

  const { createProductConversation, loadingConversation } =
    useConversationApi();

  const { reserveProduct, loadingReserve } = useReserveApi();

  const router = useRouter();
  const route = useRoute();
  const userStore = useUserStore();

  const showDialog = ref(false);
  const showCellphoneDialog = ref(false);
  const firstMessage = ref("");

  const handleChat = () => {
    if (!userStore.isLoggedIn) {
      router.push({ path: "/login", query: { from: route.path } });

      return showMessage(1019);
    }

    if (props.userConversation?.create_by?.id == userStore?.user?.id) {
      router.push(`/chat?id=${props.userConversation?.id}`);

      return;
    }

    showDialog.value = true;
  };

  const goToChat = async () => {
    if (props.productId && props.userId && !props.userConversation) {
      const res = await createProductConversation(
        props.productId,
        props.userId,
        firstMessage.value,
      );

      if (res.failed) return;

      showDialog.value = false;

      router.push(`/chat?id=${res?.data?.data?.id}`);
    }

    firstMessage.value = "";
  };

  const submit = async () => {
    if (!userStore.isLoggedIn) {
      router.push({ path: "/login", query: { from: route.path } });

      return showMessage(1019);
    }

    const data = { product_id: props.productId, type: "sell" };

    const res = await reserveProduct(data);

    if (res.failed) return showErrorMessage(637);

    router.push("/panel/order");
  };
</script>
