<template>
  <client-only>
    <nuxt-loading-indicator
      class="rtl"
      :height="5"
      :color="colors?.primary || '#5143d0'"
    />
    <base-dialog-confirm class="global-breakpoint">
      <common-header class="mb-3" />

      <base-row noGutters>
        <base-col v-if="$display.mdAndUp" cols="4" class="md:px-3">
          <chat-list />
        </base-col>
        <base-col :cols="$display.mdAndUp ? 8 : 12" class="md:pl-3">
          <slot />
        </base-col>
      </base-row>
      <common-footer />
    </base-dialog-confirm>
  </client-only>
</template>

<script setup>
  import { colors } from "@/constants/colors";

  const { $display } = useNuxtApp();

  const router = useRouter();

  watch(
    () => $display.smAndDown,
    (isSmAndDown) => {
      router.replace(isSmAndDown ? "/chat/mobile" : "/chat");
    },
  );

  await useLayouts();
</script>

<style lang="scss" scoped>
  @media screen and (min-width: 960px) {
    .layouts-chat {
      padding-bottom: 77px;
    }
  }
</style>
