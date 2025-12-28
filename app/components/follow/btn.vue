<template>
  <base-btn
    :loading="loadingFollow"
    :variant="isFollowed ? 'outlined' : 'filled'"
    block
    size="sm"
    class="font-14 !h-9"
    :class="isFollowed ? 'text-black' : 'text-white'"
    @click="toggleFollow()"
  >
    {{ isFollowed ? "حذف دنبال" : "دنبال کردن" }}
  </base-btn>
</template>

<script setup>
  import { useFollowApi } from "@/composables/models/follow/api";

  const emit = defineEmits(["changeFollowers"]);

  const props = defineProps({
    followedId: {
      type: String,
      required: true,
    },
  });

  const { getIsFollowed, loadingFollow, isFollowed, toggleFollowed } =
    useFollowApi();

  const userStore = useUserStore();

  const toggleFollow = async () => {
    if (!userStore.isLoggedIn) return showMessage(1019, "info");

    const data = postPrepare({
      followed_id: props.followedId,
    });

    await toggleFollowed(data);
    isFollowed.value = !isFollowed.value;

    emit("changeFollowers", isFollowed.value);
  };

  if (userStore.isLoggedIn)
    getIsFollowed({
      followed_id: props.followedId,
    });
</script>
