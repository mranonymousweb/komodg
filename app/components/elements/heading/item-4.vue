<template>
  <div class="icons-box relative">
    <div v-if="$display.mdAndUp">
      <elements-image-box-item-16
        :img="icon1"
        class="hover absolute right-20 top-0 transition"
      />
      <elements-image-box-item-16
        :img="icon2"
        class="hover absolute right-0 top-40"
      />
      <elements-image-box-item-16
        :img="icon3"
        class="top-90 hover absolute right-10"
      />
      <elements-image-box-item-16
        :img="icon4"
        class="hover absolute left-20 top-0"
      />
      <elements-image-box-item-16
        :img="icon5"
        class="hover absolute left-0 top-40"
      />
      <elements-image-box-item-16
        :img="icon6"
        class="top-90 hover absolute left-10"
      />
    </div>
    <base-row justify="center">
      <base-col cols="12" md="11" lg="8">
        <header class="mb-5 lg:mb-10">
          <div
            class="leading-40 md:leading-88 flex flex-col items-center text-center text-[20px] font-extrablack text-primary sm:text-[25px] md:text-[40px] lg:text-[48px]"
          >
            <div v-if="loading" class="w-full">
              <base-skeleton
                width=""
                height=""
                contentClass="w-1/2 md:w-[200px] h-[30px] md:h-[60px] mb-4 md:mb-5 rounded-12 mx-auto"
              />
              <base-skeleton
                width=""
                height=""
                contentClass="w-full md:w-[600px] h-[30px] md:h-[60px] rounded-12 mx-auto"
              />
            </div>
            <div v-else>
              <div class="mb-4 md:mb-5"> {{ title }} </div>
              <div> {{ subTitle }}</div>
            </div>
          </div>
        </header>
        <div class="flex justify-center">
          <div v-if="loading" class="w-full">
            <base-skeleton
              width=""
              height=""
              contentClass="w-full md:w-[600px] h-[100px] md:h-[48px] mb-4 md:mb-5 rounded-12 mx-auto"
            />
          </div>
          <div
            v-else
            :class="$display.smAndDown ? 'w-full' : 'w-[75%]'"
            class="mb-6 text-justify text-[12px] font-normal leading-24 text-dark-gray sm:text-center md:text-[14px] lg:mb-10"
            v-html="desc"
          />
        </div>
      </base-col>
    </base-row>
    <base-row justify="center" class="m-0 p-0">
      <base-col cols="12" sm="9" md="6" lg="4" class="m-0 p-0">
        <div class="flex justify-center">
          <base-btn
            class="button-border !z-[22] mx-auto h-[33px] w-[150px] rounded-16 text-14 font-bold md:h-[43px] md:w-[198px] md:text-16"
            variant="solid"
            color="primary"
            @click="scrollImmediateToElementId('advice-form')"
          >
            درخواست مشاوره
          </base-btn>
        </div>
      </base-col>
    </base-row>
  </div>
</template>

<script setup>
  defineProps({
    /**
     * this is title
     */
    title: {
      type: String,
      required: true,
    },
    /**
     * subTitle of under the title
     */
    subTitle: {
      type: String,
      default: "",
    },
    /**
     * this is description of title
     */
    desc: {
      type: String,
      default: "",
    },
    /**
     * this is loading of heading
     */
    loading: {
      type: Boolean,
      default: false,
    },
  });

  const icon1 = "icon1";
  const icon2 = "icon2";
  const icon3 = "insta";
  const icon4 = "icon33";
  const icon5 = "icon";
  const icon6 = "film";
</script>

<style lang="scss" scoped>
  .top-40 {
    top: 30%;
  }
  .top-90 {
    top: 80%;
  }
  .left-10 {
    left: 8%;
  }
  .left-20 {
    left: 10%;
  }
  .right-10 {
    right: 5%;
  }
  .right-20 {
    right: 10%;
  }
  .transition {
    transition: all 0.2s ease;
  }

  .icons-box:hover {
    .hover {
      animation: rotateAnimation 1s ease-in-out 2;
    }
  }

  .text-primary-color {
    color: var(--primary) !important;
  }

  @keyframes rotateAnimation {
    0% {
      transform: rotate(0deg);
    }
    25% {
      transform: rotate(8deg);
    }
    50% {
      transform: rotate(-8deg);
    }
    75% {
      transform: rotate(8deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }
</style>
