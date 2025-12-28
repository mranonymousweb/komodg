<template>
  <div
    v-if="loading"
    class="mb-2 flex w-full flex-1 flex-grow items-center justify-center"
    :class="`border-${selectedColor}`"
  >
    <div
      v-for="(item, index) in Array(4)"
      :key="index"
      :class="{
        'flex-1': stepIcons?.length - 1 > index,
      }"
      class="flex items-center justify-center"
    >
      <!-- آیکون و نام هر مرحله -->
      <div class="flex flex-col items-center justify-center">
        <div class="text-center">
          <template v-if="stepIcons?.length - 1 >= index">
            <base-skeleton
              :width="$display.smAndDown ? '20px' : '35px'"
              :height="$display.smAndDown ? '20px' : '35px'"
            />
          </template>
        </div>
        <div class="mt-2 text-center">
          <base-skeleton width="80%" height="20px" />
        </div>
      </div>

      <!-- خط جدا کننده -->
      <div
        v-if="index < stepTitles?.length - 1"
        :class="
          currentStep > index
            ? 'bg-persian-blue mx-2 flex h-[1px] flex-1 flex-grow'
            : 'bg-persian-blue mx-2 flex h-[1px] flex-1 flex-grow'
        "
      />
    </div>
  </div>
  <div
    v-else
    class="mb-2 flex w-full items-center justify-center"
    :class="[customClass, `border-${selectedColor}`]"
  >
    <div
      v-for="(item, index) in stepTitles"
      :key="index"
      :class="{
        'flex-1': stepIcons?.length - 1 > index,
      }"
      class="flex items-center justify-center"
    >
      <!-- آیکون و نام هر مرحله -->
      <div class="flex flex-col items-center justify-center">
        <div
          class="flex items-center justify-center text-center"
          :class="
            currentStep > index && $display.smAndDown
              ? 'z-0 h-[30px] w-[30px] rounded-[50px] border border-primary'
              : currentStep <= index && $display.smAndDown
                ? 'z-0 h-[30px] w-[30px] rounded-[50px] border border-black'
                : ''
          "
        >
          <template v-if="stepIcons?.length - 1 >= index">
            <!-- test -->
            <base-img
              contain
              :aspect-ratio="1 / 1"
              :src="
                currentStep > index && $display.mdAndUp
                  ? stepIcons[index]?.image1
                  : stepIcons[index]?.image2
              "
              :min-width="$display.smAndDown ? '16px' : '30px'"
              :max-width="$display.smAndDown ? '16px' : '70px'"
              :max-height="$display.smAndDown ? '16px' : '70px'"
              class="m-1"
            >
              <!-- :class="
                currentStep > index && $display.smAndDown
                  ? 'invert-black-icon'
                  : ''
              " -->
            </base-img>
          </template>
        </div>
        <div class="mt-2 text-center">
          <p
            class="flex w-full flex-wrap items-center justify-center text-center text-8 font-normal sm:text-12"
            :style="{ color: colorDetection(item, index) }"
          >
            {{ stepTitles[index] }}
          </p>
        </div>
      </div>

      <!-- خط جدا کننده -->
      <div
        v-if="index < stepTitles?.length - 1"
        :class="
          currentStep > index
            ? 'mx-2 flex h-[1px] flex-1 flex-grow bg-primary'
            : 'mx-2 flex h-[1px] flex-1 flex-grow bg-black'
        "
      />
    </div>
  </div>
</template>

<script setup>
  import { colors } from "@/constants/colors";

  // Props definition
  const props = defineProps({
    currentStep: {
      type: Number,
      required: true,
    },
    stepTitles: {
      type: Array,
      required: true,
    },
    customClass: {
      type: String,
      default: "",
    },
    stepIcons: {
      type: Array,
      default: () => [
        {
          image1: "/svg/step1-green.svg",
          image2: "/svg/step1-black.svg",
        },
        {
          image1: "/svg/step2-green.svg",
          image2: "/svg/step2-black.svg",
        },
        {
          image1: "/svg/step3-green.svg",
          image2: "/svg/step3-black.svg",
        },
        {
          image1: "/svg/step4-green.svg",
          image2: "/svg/step4-black.svg",
        },
      ],
    },
    activeColor: {
      type: String,
      default: colors.primary,
    },
    successColor: {
      type: String,
      default: colors.primary,
    },
    defaultColor: {
      type: String,
      default: "black",
    },
    selectedColor: {
      type: String,
      default: colors.primary,
    },
    loading: {
      type: Boolean,
      default: false,
    },
  });

  // Methods
  const typeDetection = (item, i) => {
    return props.currentStep === i + 1
      ? "active"
      : props.currentStep > i + 1
        ? "primary"
        : i === props.stepTitles?.length - 1
          ? "last"
          : "default";
  };

  const colorDetection = (item, i) => {
    return typeDetection(item, i) === "active"
      ? props.activeColor
      : typeDetection(item, i) === "primary"
        ? props.successColor
        : props.defaultColor;
  };
</script>

<style lang="scss" scoped>
  /* Remove all styles as they're now handled by Tailwind */
</style>
