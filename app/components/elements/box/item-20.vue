<template>
  <div class="box-item-20 flex-1">
    <div
      class="box-item-20 bg-box box custom-box-shadow h-full rounded-8 p-5 sm:rounded-16 sm:p-10"
    >
      <div class="h-full">
        <div class="halo" />
        <base-card
          class="content overflow flex h-full flex-col justify-center bg-transparent transition"
          elevation="0"
        >
          <base-card-title
            class="overflow mb-2 flex flex-col items-start p-0 sm:!mb-5"
          >
            <div
              v-if="icon"
              class="bg-box custom-box-shadow mb-6 w-fit rounded-16 p-2"
            >
              <base-img :src="icon" height="30px" width="30px" />
            </div>
            <h3
              class="lin-25 sm:leading-33 one-leading-text text-14 font-extrabold sm:text-20"
              :class="[
                titleColor,
                isCenter && $display.xs ? 'text-center' : '',
                titleClass,
              ]"
            >
              {{ title }}
            </h3>
          </base-card-title>
          <base-card-text class="!p-0" :class="isCenter && 'flex-0'">
            <p
              class="break-words text-justify text-12 font-normal leading-24 text-dark-gray sm:text-16 md:leading-30"
            >
              {{ desc }}
            </p>
          </base-card-text>
        </base-card>
      </div>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    /**
     * this is title
     */
    title: {
      type: String,
      default: "",
    },

    /**
     * this is description of title
     */
    desc: {
      type: String,
      default: "",
    },

    /**
     * icon image url
     */
    icon: {
      type: String,
      default: null,
    },

    titleColor: {
      type: String,
      default: "text-dark-gray",
    },
    isCenter: {
      type: Boolean,
      default: false,
    },
    titleClass: {
      type: String,
      default: "",
    },
  });
</script>

<style lang="scss">
  .bg-box {
    background: linear-gradient(
      to top,
      hsla(218, 65%, 97%, 0.7),
      hsla(218, 65%, 97%, 0.4)
    ) !important;
  }
  .box-item-20 {
    .v-card-text {
      letter-spacing: 0 !important;
    }

    .transition {
      transition: all 0.5s ease-in-out;
    }

    .overflow {
      overflow: unset;
    }
    .wrap-title {
      white-space: normal !important;
    }
  }

  .box-item-20:hover {
    .halo {
      transform: scale(1.9);
    }
  }
</style>

<style scoped lang="scss">
  .box-item-20 {
    .w-fit {
      width: fit-content !important;
    }
    .custom-box-shadow {
      // backdrop-filter: blur(300px);
      // box-shadow: 0px 20px 40px 0px #0000001a;
      @apply glass border-transparent outline-none;
      box-shadow: 0px 20px 40px #0000001a !important;
    }
  }
  .height-66 {
    height: 66px;
  }

  .box {
    position: relative;
    overflow: hidden;
    transition: background-color 0.3s ease;
  }

  .halo {
    position: absolute;
    bottom: -50%;
    left: -50%;
    width: 100%;
    height: 100%;
    background: radial-gradient(
      46.52% 46.52% at 48.84% 50.88%,
      rgba(160, 150, 255, 0.6) 0%,
      rgba(160, 150, 255, 0.4) 53%,
      rgba(235, 239, 255, 0.7) 100%
    );
    transform: scale(0);
    transform-origin: bottom left;
    transition: transform 0.6s ease;
    border-radius: 50%;
  }

  .box-item-20 .content {
    position: relative;
    z-index: 1;
  }
</style>
