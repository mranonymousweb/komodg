<template>
  <span>
    <div class="position-relative cursor-pointer" @click="vModel = true">
      <span class="relative">
        <nuxt-icon
          name="mdi:bell-outline"
          class="relative cursor-pointer text-primary"
          size="25px"
        />
        <base-chip
          v-if="userStore.notifications?.length"
          class="absolute right-[-10px] top-[-10px] bg-primary text-white"
        >
          {{ userStore.notifications?.length }}
        </base-chip>
      </span>
    </div>
    <div class="drawer drawer-end z-[9999]">
      <input :checked="vModel" type="checkbox" class="drawer-toggle" />
      <div class="drawer-side z-[9999]">
        <label class="drawer-overlay" @click="vModel = false" />

        <div
          class="relative min-h-full w-80 overflow-y-auto bg-base-100 p-4 transition-transform duration-300 ease-in-out"
        >
          <div class="flex items-center justify-between">
            <div class="text-14 font-bold md:text-20">اعلانات شما</div>
            <base-btn size="sm" circle variant="text" @click="vModel = false">
              <nuxt-icon name="mdi:close" />
            </base-btn>
          </div>
          <template
            v-if="
              userStore.loadingNotification && !userStore.notifications?.length
            "
          >
            <base-skeleton
              v-for="item in 6"
              :key="'skeleton' + item"
              height="100px"
              width="100%"
              content-class="rounded-6 mb-2 bg-primary/10"
            />
          </template>
          <template v-else-if="userStore.notifications?.length">
            <div v-for="(item, index) in userStore.notifications" :key="index">
              <div class="mb-2 rounded-6 bg-primary/10 p-3">
                <div class="mb-2 flex justify-between">
                  <div class="text-16">
                    {{ item.data?.message }}
                  </div>
                  <base-btn
                    variant="text"
                    :loading="userStore.loadingNotification"
                    class="!min-h-0 !p-0"
                    @click="() => read(item.id)"
                  >
                    <nuxt-icon name="mdi:close" size="20" />
                  </base-btn>
                </div>
                <div class="flex items-center gap-[2px]">
                  <nuxt-icon name="mdi:clock-outline" size="17" />
                  <span class="text-14">
                    {{
                      formatDatetime(item.created_at, "jD jMMMM jYYYY - HH:mm")
                    }}
                  </span>
                </div>
              </div>
            </div>
          </template>
          <base-no-item v-else expand-viewport class="justify-center" />
        </div>
      </div>
    </div>
  </span>
</template>

<script setup>
  import { useUserStore } from "@/stores/user";

  const vModel = defineModel({
    type: Boolean,
    required: true,
  });

  const userStore = useUserStore();
  const route = useRoute();

  const read = async (id) => {
    await userStore.readNotification(id);
    getNotifications();
  };

  const getNotifications = async () => {
    setTimeout(async () => {
      const response = await userStore.getUserNotifications({
        server: false,
      });

      if (!response.failed) userStore.setWallet(response.data.wallet);
    }, 100);
  };

  watch(
    () => route.path,
    () => {
      getNotifications();
    },
  );

  getNotifications();
</script>

<style scoped lang="scss">
  .drawer-side {
    animation: slideIn 0.3s ease-in-out;
  }

  @keyframes slideIn {
    from {
      transform: translateX(100%);
    }
    to {
      transform: translateX(0);
    }
  }
</style>
