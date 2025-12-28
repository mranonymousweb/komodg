<template>
  <div
    class="common-panel pa-5 relative flex flex-col justify-between gap-5 rounded-12 py-8 md:items-center md:rounded-12 "
  >
    <div>
      <div class="flex flex-col items-center gap-2">
        <!-- <user-dashboard-avatar-dialog /> -->
        <!-- <div class="flex flex-col items-center justify-center font-normal">
          <span class="text-16 text-dark-gray">
            {{ userStore?.user?.first_name }}
          </span>
          <span class="dark-black-transparent-text text-14">
            {{ userStore?.user?.cellphone }}
          </span>
        </div> -->
        <h1 class="font-bold">پروفایلم</h1>
      </div><br/>

      <div class="flex flex-col gap-4 px-2 pt-2 lg:px-4 xl:px-10">
        <div
          v-for="(item, index) in panelItems"
          :key="index"
          class="expand-width cursor-pointer"
        >
          <common-dashboard-nav-item
            v-model="showChildren"
            :title="item?.title"
            :children="panelItems"
            :img="item?.icon ?? item?.icon?.url"
            :url="item?.url"
          />
        </div>
        <common-dashboard-nav-item
          title="فعلا خدا حافظ"
          img="/svg/logout.svg"
          :children="panelItems"
          class="mb-4"
          @click="logout()"
        />
      </div>
    </div>
    <div
      class="text-dark-black flex flex-col items-center justify-center gap-1 text-14"
    >
      <span>{{ constants?.WEBSITE_TITLE }}</span>
    </div>
  </div>
</template>

<script setup>
  import { useUserStore } from "@/stores/user";
  import constants from "@/constants/global-constants";

  defineProps({
    panelItems: {
      type: Array,
      default: () => [],
    },
    // loading: {
    //   type: Boolean,
    //   default: false,
    // },
  });

  const router = useRouter();
  const userStore = useUserStore();
  const showChildren = ref(false);

  const logout = () => {
    userStore.exit();
    router.replace("/");
  };
</script>

<style scoped lang="scss">
  .sidebar-container {
    border: 1px solid #ffcc0033;
    background: white;
    border-radius: 12px;
    overflow: hidden;

    direction: rtl;
  }

  .header {
    background-repeat: no-repeat;
    background-size: 100% 90%;
    background-position: center start;
    position: relative;
    width: 100%;
    min-height: 130px;
    padding-bottom: 60px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  @media (max-width: 960px) {
    .header {
      padding-bottom: 30%;
      min-height: 100px;
      background-size: 100% 80%;
    }
  }
  @media screen and (max-width: 768px) {
    .header {
      padding-bottom: 30%;
      min-height: 100px;
      background-size: 100% 80%;
    }
  }

  .avatar {
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translate(-50%);
    width: 60px;
    height: 60px;
    border-radius: 50%;
    overflow: hidden;
    border: 4px solid white;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      .edit-overlay {
        opacity: 1;
      }
    }
  }
  @media (max-width: 960px) {
    .avatar {
      bottom: 40px;
    }
  }
  @media screen and (max-width: 768px) {
    .avatar {
      transform: translate(-50%, -50%);
      bottom: 0;
    }
  }
  @media screen and (max-width: 425px) {
    .avatar {
      transform: translate(-50%, -50%);
      bottom: -15px;
    }
  }
  .edit-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: #004b8780;
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .border-style-dashboard-card {
    border-radius: 16px;
    box-shadow: none !important;
  }
</style>
