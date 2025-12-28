<template>
  <div class="p-10 md:rounded-12">
    <user-dashboard-heading
      :hasIcon="false"
      hasBackBtnMobile
      title="کیف پولم"
      class="md:mb-3"
      @goBack="goBack"
    />

    <base-divider />
    <base-tab
      v-model="activeTab"
      :tabs="items"
      height="728px"
      tabsContainerClass="pb-2 bg-white"
      activeClass="font-bold"
      tabsClass="text-dark-gray md:px-0"
    >
      <template #content="{ tab }">
        <wallet-box v-if="tab.key === 'box'" />
        <wallet-transactions v-else-if="tab.key === 'history'" />
        <wallet-withdrawal v-else-if="tab.key === 'withdrawal'" />
        <wallet-charge v-else-if="tab.key === 'charge'" />
      </template>
    </base-tab>
  </div>
</template>

<script setup>
  definePageMeta({
    layout: "dashboard",
    middleware: "dashboard",
  });

  const router = useRouter();

  const activeTab = ref("box");

  const items = ref([
    { title: "موجودی", key: "box" },
    { title: "تاریخچه تراکنش", key: "history" },
    { title: "برداشت وجه", key: "withdrawal" },
    { title: "شارژ کیف پول", key: "charge" },
  ]);

  const goBack = () => {
    router.go(-1);
  };
</script>
