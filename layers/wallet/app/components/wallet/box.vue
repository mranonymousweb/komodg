<template>
  <div>
    <base-row class="my-6 flex items-center">
      <base-col lg="4" sm="6" cols="12">
        <elements-box-item-50
          title="کل پولم"
          image=""
          :amount="userStore.user?.total_money || 0"
          containerClass="h-[176px]  w-full"
        />
      </base-col>
      <base-col lg="4" sm="6" cols="12">
        <elements-box-item-50
          title="اونقدری که میتونی برداری"
          :hasBtn="true"
          :amount="userStore.user?.balance || 0"
          containerClass="h-[176px]  w-full"
          @clickBtn="showDialog = true"
        />
      </base-col>
      <base-col lg="4" sm="6" cols="12">
        <elements-box-item-50
          title="کل درآمد کمدت تاالان"
          :amount="userStore.user?.total_income || 0"
          containerClass="h-[176px] w-full"
        />
      </base-col>
    </base-row>
    <wallet-withdrawal-dialog v-model="showDialog" />
  </div>
</template>

<script setup>
  const showDialog = ref(false);

  const userStore = useUserStore();
</script>
