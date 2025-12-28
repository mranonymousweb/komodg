<template>
  <video
    v-if="showVideo"
    ref="playVideo"
    :width="$display.mdAndUp ? '600px' : '300'"
    :height="$display.mdAndUp ? '400px' : '200'"
    class="expand relative overflow-hidden rounded-30"
    :class="videoClasses"
    controls
    autoplay
    :src="videoSrc"
  >
    <source :src="videoSrc" type="video/mp4" />
    Your browser does not support the video tag.
  </video>
  <base-img
    v-else
    id="video-cover"
    :src="imageSrc"
    class="expand relative overflow-hidden rounded-30"
    :class="videoClasses"
    :aspect-ratio="aspectRatio"
    cover
    fillContent
  >
    <base-overlay :model-value="true" class="flex items-center justify-center">
      <base-img
        src="img/play-icon.svg"
        :width="$display.mdAndUp ? '60px' : '32px'"
        class="cursor-pointer"
        @click="toggleVideo"
      />
    </base-overlay>
  </base-img>
</template>

<script setup>
  defineProps({
    videoSrc: {
      type: String,
      required: true,
    },
    imageSrc: {
      type: String,
      required: true,
    },
    aspectRatio: {
      type: Number,
      required: true,
    },
  });

  const showVideo = ref(false);
  const playVideo = ref(null);

  const videoClasses = "border-primary border-4 box-border h-fit";

  const toggleVideo = () => {
    showVideo.value = true;
    if (showVideo.value) playVideo.value?.play();
  };
</script>
