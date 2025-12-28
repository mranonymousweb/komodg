<template>
  <div class="rounded-12 border p-3" :class="containerClass">
    <div class="flex items-center gap-2 text-black">
      <div class="h-[65px]">
        <span class="text-14">{{ title }}:</span>
        <div class="my-2 w-full border-t" />
      </div>

      <base-img :src="image" contain :width="width" :height="height" />
    </div>
    <p class="my-4 text-center text-14 font-semibold text-black">
      {{
        typeof amount == "number" ? formatNumber(amount) : amount ? amount : ""
      }}
      {{ typeof amount == "number" || amount ? postfix : "" }}
    </p>
    <div class="mt-auto flex items-end justify-center">
      <base-btn
        v-if="hasBtn"
        size="sm"
        class="bg-black text-white"
        @click="emit('clickBtn')"
      >
        {{ btnText }}
      </base-btn>
    </div>
  </div>
</template>

<script setup>
  const emit = defineEmits(["clickBtn"]);

  defineProps({
    title: { type: String, default: "" },
    amount: { type: String, default: "" },
    containerClass: { type: String, default: "" },
    height: { type: String, default: "20px" },
    width: { type: String, default: "20px" },
    btnText: { type: String, default: "برداشت" },
    hasBtn: { type: Boolean, default: false },
    postfix: { type: String, default: "تومان" },
  });
</script>
