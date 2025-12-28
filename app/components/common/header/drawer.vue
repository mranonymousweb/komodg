<template>
  <div class="drawer drawer-end z-[9999]">
    <input :checked="vModel" type="checkbox" class="drawer-toggle" />
    <div class="drawer-side z-[9999]">
      <label class="drawer-overlay" @click="vModel = false" />

      <div
        class="relative z-[9999] min-h-full w-80 bg-base-100 p-4 transition-transform duration-300 ease-in-out"
      >
        <client-only>
          <div v-if="!hasLogin" class="p-4 pt-0">
            <base-btn to="/login" block> ورود/ثبت نام </base-btn>
          </div>
        </client-only>

        Menu Items
        <div v-for="(item, index) in menuItems" :key="index">
          <base-collapse-card
            v-if="item.children?.length"
            :title="item.title"
            titleClass="!text-neutral !text-base"
          >
            <nuxt-link
              v-for="(link, _index) in item.children"
              :key="_index"
              :to="link?.url"
              class="mr-4 flex w-full cursor-pointer items-center pb-2"
              @click="vModel = false"
            >
              <p class="py-1 text-sm font-normal text-neutral">
                {{ link?.title }}
              </p>
            </nuxt-link>
          </base-collapse-card>
          <div v-else class="p-4">
            <nuxt-link
              :to="item.url"
              class="!text-base !text-neutral"
              @click="vModel = false"
            >
              {{ item.title }}
            </nuxt-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const vModel = defineModel({
    type: Boolean,
    required: true,
  });

  defineProps({
    menuItems: {
      default: () => ({}),
      type: Object,
    },
    hasLogin: {
      type: [Boolean, String],
      default: false,
    },
  });
</script>
