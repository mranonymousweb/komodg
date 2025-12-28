<template>
  <div
    class="box-item-21 bg-box-hover flex flex-1 items-center rounded-16 p-5 transition sm:p-8"
    :class="[
      disabled ? 'bg-gray-2' : 'custom-box-item-21 cursor-pointer bg-primary',
    ]"
  >
    <nuxt-link
      :to="to"
      :class="[disabled ? 'cursor-default' : 'cursor-pointer']"
    >
      <div class="relative flex flex-col justify-center">
        <div class="transition-img mb-4 transition sm:mb-5">
          <base-img
            :src="img"
            :width="$display.xs ? '25px' : '35px'"
            :height="$display.xs ? '25px' : '35px'"
          />
        </div>
        <div class="transition-title-hover title-hover relative transition">
          <h3
            class="two-leading-text transition-title overflow-visible text-14 font-normal sm:text-18"
            :class="{ 'text-white': disabled }"
          >
            {{ title }}
          </h3>
          <div class="arrow-parent absolute right-0">
            <base-img
              :src="arrow"
              :width="$display.xs ? 14 : 20"
              :height="$display.xs ? 21 : 30"
              class="arrow-hidden arrow-hover"
            />
          </div>
        </div>
      </div>
    </nuxt-link>
  </div>
</template>

<script setup>
  defineProps({
    /**
     * icon image address
     */
    img: {
      type: String,
      required: true,
    },

    /**
     * title of service in blive the icon
     */
    title: {
      type: String,
      required: true,
    },

    /**
     * addres to website
     */
    to: {
      type: String,
      default: "",
    },
    /**
     * disabled the item
     */
    disabled: {
      type: Boolean,
      default: false,
    },
  });

  const arrow = "img/box/item-21/arrow-left.svg";
</script>

<style scoped lang="scss">
  .box-item-21 {
    overflow: hidden;
  }

  .transition {
    transition: all 0.5s ease;
  }

  .box-item-21 .arrow-parent {
    bottom: -18px;
  }
  .box-item-21 .h-55 {
    height: 55px;
  }

  .box-item-21 .arrow-hidden {
    transition: all 0.5s ease;
    transform: translateY(90px);
  }

  .custom-box-item-21 {
    .title-hover {
      @apply text-white;
    }

    &:hover {
      background: #dbe5f8;

      .transition-img {
        transform: translateY(-100px);
        opacity: 0.2;
      }

      .transition-title-hover {
        transform: translateY(-80%);
        @apply text-primary;
      }

      .arrow-hover {
        transform: translateY(25%);
      }
    }
  }

  @media screen and (max-width: 600px) {
    .box-item-21:hover .transition-title-hover {
      transform: translateY(-80%);
    }
    .box-item-21:hover .arrow-hover {
      transform: translateY(30%);
    }
  }
</style>
