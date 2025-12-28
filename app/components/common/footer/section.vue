<template>
  <div v-if="$display.mdAndUp" class="flex">
    <div
      v-for="(item, index) in footerItems"
      :key="index"
      class="gi-footer-widget flex-1 pr-4"
      data-aos="fade-up"
      data-aos-duration="500"
      :data-aos-delay="200 * (index + 1)"
    >
      <h4
        class="gi-footer-heading font-Poppins relative mb-[20px] block w-full border-b-[1px] border-solid border-[#eee] pb-[15px] text-[18px] font-medium capitalize leading-[1.2] tracking-[0] text-[#4b5966] max-[991px]:mb-[20px] max-[991px]:text-[14px]"
      >
        {{ item.title }}
      </h4>

      <div class="gi-footer-links">
        <ul class="align-item-center">
          <li
            class="gi-footer-link m-[0] mb-[16px] border-[0] p-[0] text-[16px] font-normal leading-[1.5] text-primary"
          >
            <div
              v-for="(link, _index) in item.children"
              :key="_index"
              class="flex items-center justify-center"
            >
              <base-img
                v-if="item?.title == 'ارتباط با ما'"
                :src="link?.icon"
                width="30px"
                height="40px"
                class="ml-2"
              />
              <nuxt-link
                :to="link?.url"
                class="flex w-full cursor-pointer items-center py-2"
                @click="vModel = false"
              >
                <p
                  class="relative mb-[0] inline-block cursor-pointer break-all p-[0] text-[14px] font-normal leading-[20px] tracking-[0] text-[#777] transition-all duration-[0.3s] ease-in-out hover:text-primary hover:opacity-[1]"
                >
                  {{ link?.title }}
                </p>
              </nuxt-link>
            </div>
            <div
              v-if="item?.title == 'ارتباط با ما'"
              class="gi-footer-social mt-4"
            >
              <div class="gi-footer-widget">
                <div class="gi-footer-links">
                  <ul class="flex flex-wrap items-center">
                    <li
                      v-for="(social, _index) in socialItems"
                      :key="_index"
                      class="gi-footer-link"
                    >
                      <nuxt-link
                        :to="social?.url || '#'"
                        class="flex w-full cursor-pointer items-center pl-2"
                        @click="vModel = false"
                      >
                        <p
                          class="flex h-[30px] w-[30px] items-center justify-center bg-[#4b5966] text-[15px] capitalize"
                        >
                          <base-img
                            :src="social?.icon"
                            :alt="social.title"
                            width="16px"
                            height="24px"
                            class="text-[16px] text-[#fff]"
                          />
                        </p>
                      </nuxt-link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
  <div v-else>
    <base-collapse-card
      v-for="(item, index) in footerItems"
      :key="index"
      :withDivider="true"
      :showIcon="true"
    >
      <template #title>
        <h4
          class="gi-footer-heading font-Poppins relative block w-full text-[18px] font-medium capitalize leading-[1.2] tracking-[0] text-[#4b5966] max-[991px]:text-[14px]"
        >
          {{ item.title }}
        </h4>
      </template>
      <div>
        <ul class="align-item-center">
          <li
            class="gi-footer-link m-[0] mb-[16px] border-[0] p-[0] text-[16px] font-normal leading-[1.5] text-primary"
          >
            <div
              v-for="(link, _index) in item.children"
              :key="_index"
              class="flex pb-5"
            >
              <base-img
                v-if="item?.title == 'ارتباط با ما'"
                :src="link?.icon"
                width="30px"
                height="40px"
              />
              <nuxt-link
                :to="link?.url"
                class="flex w-full cursor-pointer items-center p-3"
                @click="vModel = false"
              >
                <p
                  class="relative mb-[0] inline-block cursor-pointer break-all p-[0] text-[14px] font-normal leading-[20px] tracking-[0] text-[#777] transition-all duration-[0.3s] ease-in-out hover:text-primary hover:opacity-[1]"
                >
                  {{ link?.title }}
                </p>
              </nuxt-link>
            </div>
            <div class="gi-footer-social">
              <div class="gi-footer-widget">
                <div class="gi-footer-links">
                  <ul class="flex flex-wrap items-center">
                    <li
                      v-for="(social, _index) in socialItems"
                      :key="_index"
                      class="gi-footer-link pr-[5px]"
                    >
                      <nuxt-link
                        :to="social?.url || '#'"
                        class="flex w-full cursor-pointer items-center p-3"
                        @click="vModel = false"
                      >
                        <p
                          class="flex h-[40px] w-[40px] items-center justify-center bg-[#4b5966] text-[15px] capitalize"
                        >
                          <base-img
                            :src="social?.icon"
                            :alt="social.title"
                            width="30px"
                            height="40px"
                            class="text-[16px] text-[#fff]"
                          />
                        </p>
                      </nuxt-link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </base-collapse-card>
  </div>
</template>

<script setup>
  defineProps({
    footerItems: {
      default: () => ({}),
      type: Object,
    },
    socialItems: {
      default: () => ({}),
      type: Object,
    },
  });
</script>
