<template>
  <base-btn
    variant="text"
    block
    class="!block bg-white !p-0"
    @click="vModel = true"
  >
    <div class="flex flex-1 items-center justify-between gap-1">
      <div class="flex items-center justify-center gap-1">
        <nuxt-icon
          name="material-symbols:report-outline"
          class="text-28 text-gray-500"
        />

        <p class="text-14 font-normal text-gray-500"> گزارش آگهی </p>
      </div>

      <nuxt-icon name="mdi:chevron-left" class="text-28 text-gray-500" />
    </div>
  </base-btn>

  <base-dialog v-model="vModel">
    <div class="flex flex-col gap-4">
      <div class="flex items-center justify-between">
        <p class="text-14 font-normal text-gray-500"> گزارش آگهی</p>
        <base-btn class="border-none bg-white shadow-none hover:bg-transparent">
          <nuxt-icon
            name="mdi:close"
            size="20"
            class="text-coral-red rounded-full"
            @click="vModel = false"
          />
        </base-btn>
      </div>
      <div class="w-full rounded-16 bg-gray-100 !p-0">
        <form-text-area
          v-model="reportText"
          class="!px-1"
          height="150px"
          backgroundColor="gray-100"
          required
          placeholder="گزارش مشکل"
        />
      </div>
      <base-btn
        class="w-[140px] self-end text-14 text-white"
        :loading="loadingReport"
        size="md"
        :disabled="!reportText.trim()"
        @click="submit"
      >
        ارسال
      </base-btn>
    </div>
  </base-dialog>
</template>

<script setup>
  ///// imports /////
  import { useReportApi } from "@/composables/models/report/api";
  import { useUserStore } from "@/stores/user";

  ///// page meta /////

  ///// v-models /////
  const vModel = defineModel({
    type: Boolean,
    default: false,
  });

  ///// props/emits /////
  const props = defineProps({
    id: {
      type: String,
      required: true,
    },
  });

  ///// refs /////
  const { createReport, loadingReport } = useReportApi();
  const reportText = ref("");
  const userStore = useUserStore();
  const route = useRoute();

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////
  const submit = async () => {
    if (!userStore?.isLoggedIn) {
      showErrorMessage(602);
      router.push({
        path: "/login",
        query: {
          from: route.path,
        },
      });

      return;
    }

    const res = await createReport(
      postPrepare({
        user_id: userStore.user?.id,
        created_by: userStore.user?.id,
        model_id: props.id,
        model_type: "Product",
        title: "گزارش مشکل",
        desc: reportText.value,
      }),
      undefined,
      false,
    );

    if (res.failed) return;

    vModel.value = false;
    reportText.value = "";
    showMessage(1014);
  };

  ///// watchers /////

  ///// lifecycle /////
</script>
