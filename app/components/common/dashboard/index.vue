<template>
  <div
    class="mx-auto ml-auto pb-4"
    :class="$display.mdAndUp ? 'sidebar-container' : 'sidebar-sm-container'"
  >
    <div class="header flex flex-col items-center pt-5">
      <h2 class="text-20 font-bold"> {{ userStore?.user?.full_name }}</h2>
      <p class="my-2 text-16 font-normal"> {{ userStore?.user?.cellphone }}</p>
      <div class="avatar">
        <form-avatar-picker
          :initImage="
            userStore?.user?.default_avatar
              ? userStore?.user?.default_avatar
              : '/img/default.jpg'
          "
        />
      </div>
    </div>

    <div class="pt-2">
      <div
        v-for="(item, index) in loading ? Array(8) : panelItems"
        :key="index"
        class="w-full cursor-pointer"
        @click="itemClicked(item)"
      >
        <span v-if="loading" class="flex items-center">
          <v-skeleton-loader
            width="30px"
            height="30px"
            class="custom-rounded mr-2"
          />
          <v-skeleton-loader
            type="text"
            width="60px"
            height="20px"
            class="mr-3 mt-1"
          />
        </span>
        <common-dashboard-nav-item
          v-else
          v-model="showChildren"
          :title="item.title"
          :children="panelItems"
          :img="item?.icon ?? item?.icon?.url"
          :url="item?.url"
        />
      </div>
    </div>
    <common-dashboard-nav-item
      title="خروج"
      img="/svg/logout.svg"
      :children="panelItems"
      class="mb-4"
      @click="logout()"
    />
  </div>
</template>

<script setup>
  import { useUserStore } from "@/stores/user";

  defineProps({
    panelItems: {
      type: Array,
      default: () => [],
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const router = useRouter();
  const userStore = useUserStore();
  const showChildren = ref(false);

  const itemClicked = (item) => {
    // this.$emit("itemClicked", item);
    if (item?.children?.length !== 0) {
      showChildren.value = !showChildren.value;
    } else {
      if (item?.id === "01hwmmkkaw4kyhka588qgb7132") {
        router.replace("/");
        this.$store.dispatch("exit");
      } else {
        router.push(item?.url);
      }
    }
  };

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
    background-image: url("/svg/header-panel.svg");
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
    @apply rounded-16 border-2 border-gray-100;
  }
</style>
