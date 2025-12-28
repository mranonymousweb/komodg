<template>
  <div class="scroll-card-container">
    <div ref="scrollCard" class="scroll-card">
      <div
        v-for="(item, i) in extendedItems"
        :key="`auto-scroll-${i}`"
        :id="key"
        :class="itemClass"
      >
        <slot :item="item" :index="i" />
      </div>
    </div>
  </div>
</template>

<script setup>
  const props = defineProps({
    items: {
      type: Array,
      default: () => [],
    },
    id: {
      type: Number,
      default: () => Math.ceil(Math.random() * 1000),
    },
    height: {
      type: String,
      default: "500px",
    },
    itemWidth: {
      type: String,
      default: "300px",
    },
    itemDuration: {
      type: String,
      default: "7s",
    },
    itemClass: {
      type: String,
      default: "",
    },
  });

  const scrollCard = ref(null);

  const key = computed(() => `auto-scroll-${props.id}`);

  const length = computed(() => props.items?.length);

  const extendedItems = computed(() => {
    const firstThree = props.items?.slice(0, 5) || [];

    return [...props.items, ...firstThree];
  });
</script>

<style scoped lang="scss">
  .scroll-card {
    display: flex;
    gap: 16px;
    width: max-content;
    position: absolute;
    right: 0;
    animation: scroll calc(v-bind(itemDuration) * v-bind(length)) linear 2s
      infinite;

    & > * {
      flex: 0 0 v-bind(itemWidth);
    }

    &:hover {
      animation-play-state: paused;
    }

    &-container {
      position: relative;
      width: 100%;
      height: v-bind(height);
      overflow: hidden;
    }
  }

  @keyframes scroll {
    100% {
      right: calc((v-bind(itemWidth) * -1 - 16px) * v-bind(length));
    }
  }
</style>
