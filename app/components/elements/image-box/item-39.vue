<template>
  <div class="relative">
    <!-- <base-img :src="imgSrc" class="w-full z-0" /> -->
    <base-img
      :src="imgSrc"
      cover
      max-width="100%"
      max-height="75dvh"
      alt="image"
    />
    <div
      class="absolute left-4 top-16 md:left-16 lg:bottom-[10%] lg:left-[500px] lg:top-auto"
    >
      <p
        class="mb-[20px] text-[20px] font-medium leading-[1] tracking-[0] text-primary max-[767px]:mb-[10px] max-[767px]:text-[16px] max-[360px]:text-[13px]"
      >
        {{ desc }}
      </p>
      <h1
        class="gi-slide-title relative mb-[30px] text-[55px] font-bold leading-[68px] tracking-[0.05rem] text-[#fff] max-[1399px]:text-[40px] max-[1399px]:leading-[50px] max-[1199px]:text-[32px] max-[1199px]:leading-[42px] max-[991px]:text-[26px] max-[991px]:leading-[36px] max-[767px]:mb-[20px] max-[767px]:text-[22px] max-[767px]:leading-[32px] max-[420px]:text-[18px] max-[420px]:leading-[28px] max-[360px]:text-[17px] max-[360px]:leading-[27px]"
      >
        {{ text }}
      </h1>
      <div class="gi-slide-btn block">
        <nuxt-link
          :to="link"
          class="gi-btn-1 relative inline-flex items-center overflow-hidden border-[0] bg-[#4b5966] px-[15px] py-[10px] text-center text-[15px] font-medium tracking-[0] text-[#fff] transition-all duration-[0.3s] ease-in-out hover:bg-primary hover:text-[#fff] max-[767px]:px-[10px] max-[767px]:py-[6px] max-[767px]:text-[13px]"
        >
          الان رزرو کنید
          <nuxt-icon name="mdi:arrow" />
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    imgSrc: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    desc: {
      type: String,
      default: "",
    },
    link: {
      type: String,
      default: "",
    },
  });
</script>
