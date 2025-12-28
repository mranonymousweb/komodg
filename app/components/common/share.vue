<template>
  <base-dialog
    v-model="model"
    class="rounded-12"
    contentClass="max-w-[500px] rounded-12"
  >
    <base-card class="w-full !rounded-12 !p-5">
      <base-card-title class="w-full">
        <base-row no-gutters class="w-full items-center justify-between">
          <base-col cols="11">
            <p class="custom-text-regular text-right text-primary">
              اشتراک گذاری
            </p>
          </base-col>
          <base-col cols="1" class="text-left">
            <nuxt-icon
              name="mdi-close"
              class="mr-auto cursor-pointer"
              @click="model = false"
            />
          </base-col>
        </base-row>
      </base-card-title>
      <base-card-text class="!p-0">
        <small class="my-3 text-center">
          در این بخش می‌توانید لینک این صفحه را در شبکه های اجتماعی دیگر به
          اشتراک بگذارید
        </small>
        <base-row no-gutters>
          <base-col cols="12">
            <div
              class="flex items-center justify-center rounded-md border-2 border-primary p-1"
            >
              <base-btn
                icon="mdi:content-copy"
                size="sm"
                square
                class="m-auto"
                @click="copy"
              />
              <span class="line-clamp-1 flex-1 text-ellipsis text-left">{{
                url
              }}</span>
            </div>
          </base-col>
          <base-col
            cols="12"
            class="mt-4 flex flex-wrap items-center justify-center"
          >
            <base-btn
              v-for="(value, key) in items"
              :key="key"
              :color="value.color ?? 'primary'"
              elevation="0"
              class="mx-2 rounded-md text-white"
              max-width="48px"
              @click="share(key)"
            >
              <div
                class="flex flex-col items-center justify-center text-center"
              >
                <nuxt-icon :name="`base:${value.icon}`" />
              </div>
            </base-btn>
          </base-col>
        </base-row>
      </base-card-text>
    </base-card>
  </base-dialog>
</template>

<script setup>
  import { useGlobalStore } from "@/stores/global";

  const store = useGlobalStore();
  const route = useRoute();

  // Convert data to reactive objects
  const items = {
    instagram: {
      icon: "instagram",
      title: "اینستاگرام",
      color: "primary darken-3",
    },
    telegram: {
      icon: "telegram",
      title: "تلگرام",
      color: "primary",
    },
    linkedin: {
      icon: "linkedin",
      title: "تلگرام",
      color: "primary",
    },
    youtube: {
      icon: "youtube-primary",
      title: "توییتر",
      color: "primary lighten-2",
    },
    facebook: {
      icon: "facebook-primary",
      title: "فیسبوک",
      color: "primary darken-2",
    },
  };

  // Computed properties
  const model = computed({
    get: () => store.share?.visible || false,
    set: (visible) => {
      store.setShareMetaData({
        text: "",
        url: "",
        visible,
      });
    },
  });

  const url = computed(
    () =>
      store.share?.url ||
      (typeof window != "undefined" ? window.location.origin : "") +
        route.fullPath,
  );

  // Methods
  const share = (type = "telegram") => {
    switch (type) {
      case "twitter":
        navigate(
          `https://twitter.com/intent/tweet?url=${url.value}&text=${store.share?.text}`,
        );
        break;
      case "telegram":
        navigate(`https://telegram.me/share/url?url=${url.value}`);
        break;
      case "facebook":
        navigate(`http://www.facebook.com/sharer.php?u=${url.value}`);
        break;
      case "linkedin":
        navigate(
          `http://linkedin.com/shareArticle?mini=true&amp;title=${store.share?.text}&amp;url=${url.value}`,
        );
        break;
    }
  };

  const navigate = (url) => {
    window.open(url, "_blank");
  };

  const copy = () => {
    copyText(url.value);
    toast.success("با موفقیت کپی شد.");
  };
</script>
