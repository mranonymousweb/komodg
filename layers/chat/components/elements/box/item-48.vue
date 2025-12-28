<template>
  <div
    class="box-item-30 relative text-black"
    :class="[isUnread && 'unread', isActive && 'bg-primary text-white']"
  >
    <div class="flex w-full items-center justify-between">
      <div>
        <div class="flex items-center gap-2">
          <button @click="() => emit('btnClick')">
            <nuxt-icon v-if="hasIcon" name="mdi:chevron-right" size="25" />
          </button>

          <base-img
            class="rounded-full"
            :src="img"
            cover
            width="30px"
            height="30px"
          />

          <span class="text-12 font-semibold md:text-14">{{ fullName }}</span>
        </div>
      </div>

      <div>
        <span class="text-10 md:text-12">{{ dateFormatted }}</span>
      </div>
    </div>
    <slot />
  </div>
</template>

<script setup>
  import moment from "jalali-moment";

  const emit = defineEmits(["btnClick"]);

  const props = defineProps({
    /**
     * the avatar of person
     */
    hasIcon: {
      type: Boolean,
      default: false,
    },
    img: {
      type: String,
      required: true,
    },
    /**
     * the name of the person being chatted whit
     */
    fullName: {
      type: String,
      required: true,
    },
    /**
     * the last time the chat occurred
     */
    timestamp: {
      type: String,
      required: true,
    },
    /**
     *
     */
    isUnread: {
      type: Boolean,
      default: false,
    },
    /**
     *
     */
    isActive: {
      type: Boolean,
      default: false,
    },
  });

  const dateFormatted = computed(() => {
    return moment(new Date(props.timestamp))
      .locale("fa")
      .format("jDD jMMM jYYYY");
  });
</script>

<style lang="scss" scoped>
  .box-item-30 {
    .unread::before {
      content: "";
      position: absolute;
      right: -8px;
      height: calc(100% - 32px);
      width: 6px;
      background: var(--primary);
      border-top-left-radius: 4px;
      border-bottom-left-radius: 4px;
    }

    &.isActive::after {
      content: "";
      position: absolute;
      right: -8px;
      top: 0;
      height: 100%;
      width: calc(100% + 8px);
      background: var(--blue-1);
    }
  }
</style>
