<template>
  <div class="md:rounded-12  md:p-10">
    <user-dashboard-heading
      :hasIcon="false"
      hasBackBtnMobile
      title="لیست رزرو های من"
      class="md:mb-3"
      @goBack="() => router.go(-1)"
    />
    <base-divider />

    <div v-if="loadingDashboard">
      <base-skeleton width="100%" height="500px" class="mb-2 !rounded-12" />
    </div>
    <base-col v-else cols="12">
      <div class="flex justify-center">
        <base-row no-gutters class="w-full">
          <base-col cols="12" class="!px-2 !py-0 sm:!px-0">
            <base-tab
              v-model="activeTab"
              :tabs="statusTabs"
              tabsContainerClass="pb-2 !w-full !border-b-white"
              activeClass="font-bold whitespace-nowrap
              "
              tabsBorderColor=""
              tabsClass="text-dark-gray md:px-0"
            >
              <template #content>
                <div class="my-4">
                  <base-grid
                    xl="3"
                    lg="2"
                    sm="2"
                    md="1"
                    cols="1"
                    class="mb-6 mt-6 gap-6 gap-y-6 md:mb-0 md:mt-0"
                  >
                    <order-item
                      :filteredOrders="filteredOrders"
                      :selectedOrderId="selectedOrderId"
                      :dashboards="dashboards"
                      @getReservationAgain="getReservationAgain"
                    />

                    <!-- @openSurvey="openSurveyDialog" -->
                    <base-no-item
                      v-if="!filteredOrders.length"
                      class="col-span-3 w-full py-10"
                    />
                  </base-grid>
                </div>
              </template>
            </base-tab>
          </base-col>
        </base-row>
      </div>
    </base-col>
  </div>
</template>

<script setup>
  import { useDashboardApi } from "@/composables/models/dashboard/api";

  definePageMeta({
    layout: "dashboard",
    middleware: "dashboard",
  });

  const router = useRouter();
  const selectedOrderId = ref(null);
  const showDialog = ref(false);
  const form = ref(null);
  const activeTab = ref("");

  const { dashboards, getReservations, loadingDashboard } = useDashboardApi();

  const statusTabs = computed(() => {
    return Object.keys(dashboards.value).map((key) => ({
      key,
      title: makeTabTitle(key),
    }));
  });

  const makeTabTitle = (key) => {
    const map = {
      seller: "رزرو های دریافتی",
      user: "آگهی های رزرو شده",
    };

    return map[key] || key;
  };

  const filteredOrders = computed(() => {
    return dashboards.value[activeTab.value] || [];
  });

  const getUserOrdersPage = async () => {
    loadingDashboard.value = true;
    const response = await getReservations();

    dashboards.value = response?.data;
    activeTab.value = Object.keys(response?.data)[0] || "";
    loadingDashboard.value = false;
  };

  const getReservationAgain = () => {
    getUserOrdersPage();
  };

  watch(showDialog, (val) => {
    if (!val) {
      form.value?.reset();
      model.desc = "";
      model.feedback = null;
    }
  });

  getUserOrdersPage();
</script>
