<template>
  <base-card
    class="message-card flex items-center overflow-visible rounded-8"
    color="transparent"
  >
    <base-row no-gutters align=" center" class="mb-4 w-full" :class="userImage">
      <base-col v-if="$display.mdAndUp" cols="1" order="1">
        <div class="!mt-auto">
          <base-img
            class="mr-1 !min-h-[50px] !min-w-[50px] rounded-full"
            :src="img"
            cover
            width="50px"
            height="50px"
          />
        </div>
      </base-col>
      <base-col
        :cols="$display.mdAndUp ? 11 : 12"
        :order="inverted ? 1 : 2"
        :class="inverted ? 'pl-3' : 'pr-3'"
      >
        <div
          class="text-box wrap-anywhere text-break relative h-fit p-3 pb-0 !text-right text-12 leading-20 md:text-14 md:leading-[32px]"
          :class="[
            textBg,
            textColor,
            inverted
              ? 'left-rounded mr-auto'
              : 'right-rounded ml-auto text-white',
            media ? 'w-[50%]' : 'w-fit',
          ]"
        >
          <div class="arrow" :class="[inverted ? 'left' : 'right', textBg]" />
          <span v-if="message && !media"> {{ message }} </span>
          <div v-else-if="media" class="w-full">
            <audio v-if="type == 1" :src="media" controls class="h-8 w-full" />

            <base-img
              v-else-if="type == 2"
              :src="media"
              class="max-h-[200px] rounded-md object-cover"
            />
          </div>
          <div
            v-if="createdAt"
            class="text-left text-[10px] md:text-[11px]"
            :class="
              inverted ? 'text-right text-gray-500' : 'text-left text-gray-300'
            "
          >
            {{ formatDatetime(createdAt, "jYYYY/jMM/jDD HH:mm") }}
          </div>
        </div>
      </base-col>
    </base-row>
  </base-card>
</template>

<script setup>
  defineProps({
    message: {
      type: String,
      default: "",
    },
    media: {
      type: String,
      default: "",
    },
    img: {
      type: String,
      default: "/svg/avatar-icon.svg",
    },
    /**
     *
     */
    textBg: {
      type: String,
      default: "bg-primary",
    },
    createdAt: {
      type: String,
      default: "",
    },

    /**
     *
     */
    inverted: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    textColor: {
      type: String,
      default: "",
    },
    type: {
      type: [String, Number],
      default: "",
    },
    /**
     *
     */
    userImage: {
      type: String,
      default: "",
    },
  });
</script>

<style lang="scss" scoped>
  .message-card {
    .right-rounded {
      border-radius: 16px 16px 0 16px;
    }
    .left-rounded {
      border-radius: 16px 16px 16px 0;
    }

    .text-box {
      .arrow {
        position: absolute;
        width: 15px;
        height: 14px;
        clip-path: polygon(100% 0, 100% 100%, 0 0, 100% 0);
        z-index: 2;
      }

      .right {
        bottom: 0;
        right: -13px;
        transform: rotate(180deg);
      }

      .left {
        bottom: 0;
        left: -13px;
        transform: rotate(90deg);
      }
    }
  }
</style>
