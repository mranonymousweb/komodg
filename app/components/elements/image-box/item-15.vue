<template>
  <div class="image-box-item-15 flex flex-col items-center gap-2">
    <base-img
      :src="img"
      :width="imgWidth || '48px'"
      :height="imgHeight || '48px'"
      cover
      class="mb-4 overflow-hidden rounded-full !border-2 border !border-primary sm:mb-2"
      :class="[
        isShow && 'clicked',
        $display.mdAndUp && 'gradient cursor-pointer',
      ]"
    />
    <div
      :class="[isShow && 'opacity-1', $display.mdAndUp && 'opacity0']"
      class="detail mb-2 flex flex-col items-center text-16 text-primary"
    >
      <span class="font-normal">
        {{ fullName }}
      </span>
      <span class="font-bold">
        {{ jobPosition }}
      </span>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    /**
     * image address
     */
    img: {
      type: String,
      required: true,
    },

    /**
     * first and last name for image slider
     */
    fullName: {
      type: String,
      required: true,
    },

    /**
     * jobPosition of person
     */
    jobPosition: {
      type: String,
      default: "",
    },

    /**
     * index of item
     */
    isShow: {
      type: Boolean,
      default: false,
    },

    /**
     * imgWidth for width size of image
     */
    imgWidth: {
      type: String,
      default: "50px",
    },

    /**
     * imgHeight for height size of image
     */
    imgHeight: {
      type: String,
      default: "50px",
    },
  });

  // TODO: add clicked
  // const clicked = ref(false);

  // const showClickedItem = () => {
  //   clicked.value = true;
  // };
</script>

<style scoped lang="scss">
  .image-box-item-15 .border {
    transition: all 0.3s ease;
    position: relative;
  }

  .image-box-item-15 .gradient::after {
    // @apply rounded-full;
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      41.05deg,
      rgba(81, 67, 208, 0.6) 15.83%,
      rgba(81, 67, 208, 0.25) 85.2%
    );
    transition: all 0.3s ease;
  }

  .image-box-item-15 .clicked {
    transform: scale(1.7);
  }

  .image-box-item-15 .clicked::after {
    opacity: 0;
  }

  .image-box-item-15 .detail {
    width: max-content;
    transition: all 0.3s ease;
  }
  .image-box-item-15 .opacity0 {
    opacity: 0;
    transform: scale(0.1);
  }
  .image-box-item-15 .opacity-1 {
    opacity: 1;
    transform: translateY(50%) scale(1);
  }
</style>
