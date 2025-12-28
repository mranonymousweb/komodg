<template>
  <div v-if="totalPages > 1" class="join">
    <button
      class="join-item mx-4 h-10"
      :class="{ 'btn-disabled': modelValue === 1 }"
      @click="updatePage(modelValue - 1)"
    >
      قبلی
    </button>

    <template v-for="n in displayedPages" :key="n">
      <button
        v-if="n !== '...'"
        class="btn btn-square join-item btn-sm ml-4 overflow-hidden !rounded-8 border border-black bg-transparent text-12 font-bold"
        :class="{
          '!btn-primary border-none !bg-primary text-white': modelValue === n,
        }"
        @click="updatePage(n)"
      >
        <span class="my-auto">
          {{ n }}
        </span>
      </button>
      <button
        v-else
        class="btn-disabled btn-square join-item btn-sm m-auto ml-4 rounded-8 border-0 bg-transparent"
      >
        ...
      </button>
    </template>

    <button
      class="text join-item h-10"
      :class="{ 'btn-disabled': modelValue === totalPages }"
      @click="updatePage(modelValue + 1)"
    >
      بعدی
    </button>
  </div>
</template>

<script setup>
  const emit = defineEmits(["update:modelValue"]);

  const props = defineProps({
    modelValue: {
      type: Number,
      required: true,
    },
    totalPages: {
      type: Number,
      required: true,
    },
  });

  const displayedPages = computed(() => {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];
    let l;

    for (let i = 1; i <= props.totalPages; i++) {
      if (
        i === 1 ||
        i === props.totalPages ||
        (i >= props.modelValue - delta && i <= props.modelValue + delta)
      )
        range.push(i);
    }

    range.forEach((i) => {
      if (l) {
        if (i - l === 2) rangeWithDots.push(l + 1);
        else if (i - l !== 1) rangeWithDots.push("...");
      }

      rangeWithDots.push(i);
      l = i;
    });

    return rangeWithDots;
  });

  const updatePage = (page) => {
    if (page >= 1 && page <= props.totalPages) emit("update:modelValue", page);
  };
</script>

<style lang="scss" scoped>
  .pagination {
    display: flex;
    justify-content: center;
    gap: 8px;
    margin-top: 20px;

    .page-btn {
      padding: 8px 12px;
      border: 1px solid #ddd;
      border-radius: 4px;
      background: white;
      cursor: pointer;

      &.active {
        background: #007bff;
        color: white;
      }

      &:hover:not(.active) {
        background: #f5f5f5;
      }
    }
  }
</style>
