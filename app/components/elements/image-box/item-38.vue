<template>
  <div class="gi-team-box group relative">
    <div class="gi-team-imag relative">
      <img :src="img" alt="همکار" class="w-full rounded-[5px]" />
      <div
        class="gi-team-social absolute bottom-[10px] left-[0] right-[0] top-auto m-auto opacity-0 transition-all duration-[0.3s] ease-in-out group-hover:opacity-100 max-[991px]:bottom-[15px] max-[991px]:opacity-[1]"
      >
        <ul class="align-itegi-center flex flex-row justify-center">
          <li class="gi-social-link">
            <base-btn
              :to="twitterLink"
              square
              size="sm"
              class="m-[2px] flex items-center justify-center rounded-[5px] bg-[#4b5966] hover:bg-[#5caf90]"
            >
              <nuxt-icon
                name="mdi-twitter"
                class="text-[15px] text-[#fff]"
                size="15px"
              />
            </base-btn>
          </li>
          <li class="gi-social-link">
            <base-btn
              :to="instaLink"
              square
              size="sm"
              class="m-[2px] flex items-center justify-center rounded-[5px] bg-[#4b5966] hover:bg-[#5caf90]"
            >
              <nuxt-icon
                name="mdi-instagram"
                class="text-[15px] text-[#fff]"
                size="15px"
              />
            </base-btn>
          </li>
          <li class="gi-social-link">
            <base-btn
              :to="linkedInLink"
              square
              size="sm"
              class="m-[2px] flex items-center justify-center rounded-[5px] bg-[#4b5966] hover:bg-[#5caf90]"
            >
              <nuxt-icon
                name="mdi-linkedin"
                class="text-[15px] text-[#fff]"
                size="15px"
              />
            </base-btn>
          </li>
        </ul>
      </div>
    </div>
    <div class="gi-team-info text-center">
      <h5
        class="mb-[6px] mt-[15px] text-[18px] font-bold leading-[1.2] text-[#4b5966]"
        >{{ title }}</h5
      >
      <p class="m-0 text-[13px] font-light leading-[16px] text-[#777]">
        {{ subTitle }}
      </p>
    </div>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// v-models /////

  ///// props/emits /////
  defineProps({
    img: {
      type: String,
      default: "",
    },
    title: {
      type: String,
      default: "",
    },
    subTitle: {
      type: String,
      default: "",
    },
    twitterLink: {
      type: String,
      default: "",
    },
    instaLink: {
      type: String,
      default: "",
    },
    linkedInLink: {
      type: String,
      default: "",
    },
  });

  ///// refs /////

  ///// composables/stores /////

  ///// computed /////

  ///// functions /////

  ///// watchers /////

  ///// lifecycle /////
</script>
