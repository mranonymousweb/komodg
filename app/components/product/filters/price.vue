<template>
  <div class="card w-full overflow-hidden rounded-8 p-1">
    <div class="card-body p-0">
      <div class="flex flex-col gap-3">
        <form-text-price-field
          label="از قیمت"
          :model-value="minPrice"
          @update:model-value="changeMinPrice"
        />
        <div class="">
          <input
            v-model="minPrice"
            type="range"
            :min="0"
            :max="50000000"
            :step="100000"
            @change="changeMinPrice"
          />
        </div>
        <form-text-price-field
          label="تا قیمت"
          :model-value="maxPrice"
          @update:model-value="changeMaxPrice"
        />
        <div class="">
          <input
            v-model="maxPrice"
            type="range"
            :min="0"
            :max="50000000"
            :step="100000"
            @change="changeMaxPrice"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
  const vModel = defineModel({
    type: Object,
    default: () => {},
  });

  const minPrice = ref(100);
  const maxPrice = ref(100000);

  const changeMinPrice = debounce((e) => {
    const value = e.target.value;
    minPrice.value = +value;
    vModel.value = { ...vModel.value, min_price: +value };
  }, 500);

  const changeMaxPrice = debounce((e) => {
    const value = e.target.value;
    maxPrice.value = +value;
    vModel.value = { ...vModel.value, max_price: +value };
  }, 500);
</script>

<style scoped lang="scss">
  input[type="range"] {
    width: 100%;
  }
</style>
