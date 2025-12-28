<template>
  <div :id="elementId" class="infinite-scroll">
    <slot />
    <div v-if="loading" class="pa-4 d-flex flex-center">
      <base-loader variant="dots" />
    </div>
  </div>
</template>

<script setup>
  import { onMounted, onBeforeUnmount } from "vue";

  const emit = defineEmits(["getNextPage"]);

  const props = defineProps({
    loading: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    elementId: {
      type: String,
      default: () => `scroll-div-${Math.ceil(Math.random() * 100)}`,
    },
  });

  let element;
  let isFetching = false;
  let lastScrollTop = 0;

  const handleScroll = () => {
    const currentScrollTop = Math.abs(element.scrollTop);

    if (currentScrollTop < lastScrollTop) isFetching = false;

    if (
      !isFetching &&
      element.scrollHeight - (currentScrollTop + element.clientHeight) < 10
    ) {
      isFetching = true;
      element.scrollTop =
        Math.sign(element.scrollTop) * (currentScrollTop - 10);
      emit("getNextPage");
    }

    lastScrollTop = currentScrollTop;
  };

  onMounted(() => {
    element = document.getElementById(`${props.elementId}`);
    if (!element) return;
    element.addEventListener("scroll", handleScroll);
  });

  onBeforeUnmount(() => {
    if (!element) return;
    element.removeEventListener("scroll", handleScroll);
  });
</script>
