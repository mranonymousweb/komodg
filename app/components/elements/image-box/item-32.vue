<template>
  <div>
    <div class="gi-blog-carousel owl-carousel px-[12px]">
      <div class="gi-blog-item">
        <div
          class="blog-info mb-[24px] w-full bg-[#fff] transition-all duration-[0.3s] ease-in-out"
        >
          <figure class="blog-img relative m-[0] h-auto w-full overflow-hidden">
            <a href="#">
              <img
                :src="src"
                alt="news imag"
                class="h-full w-full transition-all duration-[0.3s] ease-in-out"
            /></a>
          </figure>
          <div class="detail m-[0] w-full">
            <div
              class="absolute right-[12px] top-[12px] inline-block bg-[rgba(0,0,0,0.5)] px-[10px] py-[5px]"
            >
              <h4 class="text-center text-[18px] font-bold text-[#fff]">
                {{ day }}
              </h4>
              <span class="flex justify-center text-[12px] text-[#fff]"
                >{{ month }}
              </span>
            </div>
            <h3 class="mb-[15px] mt-[10px] p-[0] leading-[26px]"
              ><a
                href="#"
                class="font-Poppins text-[16px] font-medium leading-[22px] text-[#4b5966]"
              >
                {{ title }}
              </a>
            </h3>
            <div class="more-info pb-3">
              <a
                href="blog-detail-left-sidebar.html"
                class="flex items-center text-[13px] text-[#4b5966] transition-all duration-[0.3s] ease-in-out hover:text-primary"
              >
                Read More
                <nuxt-icon name="mdi:arrow" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  defineProps({
    title: {
      type: String,
      default: "",
    },
    day: {
      type: String,
      default: "",
    },
    month: {
      type: String,
      default: "",
    },
    src: {
      type: String,
      default: "",
    },
  });
</script>
