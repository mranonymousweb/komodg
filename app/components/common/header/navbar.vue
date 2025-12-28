<template>
  <div class="gi-main-menu flex">
    <ul
      v-for="(item, index) in menuItems"
      :key="index"
      class="flex cursor-pointer flex-wrap justify-center pl-[0]"
    >
      <li
        class="drop-list dropdown relative transition-all duration-[0.3s] ease-in-out"
      >
        <nuxt-link
          :to="item.url"
          class="block pl-[20px] pr-[30px] max-[1199px]:pl-[15px]"
        >
          <p
            class="dropdown-arrow relative flex items-center text-[15px] font-medium capitalize leading-[60px] text-[#4b5966] transition-all duration-[0.3s] ease-in-out"
          >
            {{ item.title }}
            <nuxt-icon
              v-if="item.children?.length"
              name="mdi-chevron-down"
              size="16"
            />
          </p>
        </nuxt-link>
        <ul
          v-if="item.children?.length"
          class="sub-menu invisible absolute left-0 right-auto z-[16] mt-[15px] block min-w-[205px] border-[1px] border-solid border-[#eee] bg-[#fff] py-[5px] text-left opacity-0 transition-all duration-[0.3s] ease-in-out"
        >
          <li>
            <nuxt-link
              v-for="(link, _index) in item.children"
              :key="_index"
              :to="link?.url"
              class="mr-4 flex w-full cursor-pointer items-center pb-2"
            >
              <p class="py-1 text-sm font-normal text-neutral">
                {{ link?.title }}
              </p>
            </nuxt-link>
          </li>
        </ul>
      </li>
    </ul>
  </div>
</template>

<script setup>
  defineProps({
    menuItems: {
      default: () => ({}),
      type: Object,
    },
  });
</script>
