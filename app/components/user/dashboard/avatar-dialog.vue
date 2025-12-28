<template>
  <div class="dashboard-profile-dialog">
    <div
      class="max-h-[80px] max-w-[80px] cursor-pointer"
      @click="triggerFileInput"
    >
      <base-img
        :src="userStore?.user?.avatar || img"
        width="100%"
        height="100%"
        class="rounded-full border-[3px] border-primary"
        cover
        fillContent
      >
        <base-overlay
          color="bg-primary/80"
          contained
          :model-value="true"
          class="rounded-pill items-center justify-center transition duration-150"
          :class="loadingUser ? 'opacity-100' : 'opacity-0 hover:opacity-100'"
        >
          <base-btn
            class="upload-box absolute left-0 top-0 !h-full min-h-0"
            :loading="loadingUser"
          >
            <input
              ref="fileInput"
              type="file"
              class="hidden"
              :accept="fileTypes"
              @change="handleFileSelect"
            />
            <div class="plus-icon bg-transparent">
              <base-img src="/svg/edit-profile.svg" width="20px" cover />
            </div>
          </base-btn>
        </base-overlay>
      </base-img>
    </div>
  </div>
</template>

<script setup>
  import { useUserApi } from "@/composables/models/user/api";
  import { useUserStore } from "@/stores/user";

  const props = defineProps({
    /**
     * image address
     */
    img: {
      type: String,
      default: "/svg/profile.svg",
    },
    maxFileSize: {
      type: [Number, String],
      default: 1000000,
    },
    /**
     *
     */
    fileTypes: {
      type: String,
      default: "image/jpeg, image/png, image/svg+xml, image/webp",
    },
  });

  const userStore = useUserStore();
  const { updateUser, loadingUser } = useUserApi();

  const dialog = ref(false);

  const fileInput = ref(null);

  const triggerFileInput = () => {
    fileInput.value.click();
  };

  const file = ref(null);

  const handleFileSelect = async (event) => {
    file.value = event.target.files[0];
    console.log("file.value", file.value);

    if (!file.value) return;

    if (!props.fileTypes.includes(file.value.type)) {
      showErrorMessage("فرمت فایل مجاز نیست.");

      return;
    }

    if (!!props.maxFileSize && file.value.size >= +props.maxFileSize) {
      showErrorMessage("حجم فایل بیش از 1 مگابایت است");

      return;
    }

    // newFile.value = {
    //   id: new Date().getTime(),
    //   url: URL.createObjectURL(file.value),
    // };
    // isNewFile.value = true;

    // selectedAvatarId.value = newFile.value.id;

    // const avatarUrl = await uploadMedia(file.value);

    // newFile.value = {
    //   id: avatarUrl?.data?.id,
    //   url: avatarUrl?.data,
    // };
    // selectedAvatarId.value = newFile.value?.id;

    const data = new FormData();
    data.append("avatar", file.value);

    const response = await updateUser(data, userStore.user.id);
    console.log("updateUser response:", response);

    if (response?.failed) return;

    await userStore.setUser(response.data); // آدرس جدید اینجاست
    console.log("New avatar URL:", userStore.user.avatar);
    dialog.value = false;
  };
</script>

<style lang="scss">
  .border-btn .base-btn__content {
    color: var(--primary) !important;
  }
  .dialog-content .v-dialog > .v-overlay__content {
    width: 70% !important;
  }
</style>

<style scoped lang="scss">
  @media screen and (min-width: 960px) {
    .background {
      background: linear-gradient(
        258.5deg,
        rgba(73, 138, 234, 0.3) 5.15%,
        rgba(98, 88, 203, 0.3) 58.88%
      );
    }

    .background:before {
      content: "";
      position: absolute;
      top: 0;
      right: 0;
      height: 100%;
      width: 100%;
      backdrop-filter: blur(200px);
      background: rgba(243, 245, 250, 0.3);
      z-index: -1;
    }
  }

  .border-btn {
    border: 3px var(--primary) solid !important;
  }

  .upload-box {
    width: 100px;
    height: 100px;
    border: 1px dashed var(--primary);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgba(var(--primary-rgb), 0.2);
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      border-color: var(--primary);
      background-color: rgba(var(--primary-rgb), 0.05);
    }

    .plus-icon {
      font-size: 40px;
      color: var(--primary);
    }
  }
</style>
