<template>
  <div
    class="flex h-full flex-col justify-between px-4 pt-4 md:px-8 lg:px-4 lg:pt-12 xl:p-10 xl:pt-14"
    :class="paddingBottom"
  >
    <h3
      id="tier-scale"
      class="text-center text-20 font-bold md:text-32"
      :class="titleClass"
    >
      {{ title }}
    </h3>

    <div class="mt-8 flow-root max-h-[200px]">
      <ul
        role="list"
        class="divide-gray-900/5 border-t border-gray-900/5 text-sm leading-6 text-gray-600 lg:border-t-0"
      >
        <li
          v-for="(feature, index) in features"
          :key="index"
          class="flex items-center gap-x-3 py-2 text-12 font-normal md:text-16"
          :class="titleClass"
        >
          <div
            id="checkbox-item"
            class="h-10 w-10 rounded-full shadow-2xl"
            :class="classCheckbox"
          >
            <svg
              class="relative right-[25%] top-[25%] h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fill-rule="evenodd"
                d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          {{ feature }}
        </li>
      </ul>
    </div>
    <div :class="titleClass" class="pt-8">
      <!-- price -->
      <div class="flex w-full items-center justify-center gap-1">
        <strong class="text-24 font-bold">
          {{ price.toLocaleString() }}
        </strong>
        <span class="text-16 font-bold md:text-20">تومان</span>
      </div>
      <!-- btn -->
      <div class="pt-3">
        <base-btn
          class="w-full flex-1 rounded-24 border-none p-10 px-6 py-[15px] text-16 font-extrabold hover:bg-white md:flex-initial md:text-20"
          :class="classBtn"
          @click="submit"
        >
          خرید
        </base-btn>
      </div>
    </div>
  </div>
</template>

<script setup>
  const emit = defineEmits(["submit"]);

  defineProps({
    title: {
      type: String,
      default: "",
    },
    price: {
      type: String,
      default: "",
    },
    features: {
      type: Array,
      default: () => [],
    },
    titleClass: {
      type: String,
      default: "",
    },
    classBtn: {
      type: String,
      default: "",
    },
    classCheckbox: {
      type: String,
      default: "",
    },
    paddingBottom: {
      type: String,
      default: "",
    },
  });

  const submit = () => {
    emit("submit");
  };
</script>
