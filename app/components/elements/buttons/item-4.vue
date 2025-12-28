<template>
  <div class="button-effect">
    <nuxt-link :to="to">
      <base-img
        :src="img"
        :aspect-ratio="aspectRatio"
        :width="width"
        :height="height"
        :max-width="maxWidth"
        :max-height="maxHeight"
        class="img"
        :class="[imgClass, active && 'pulse-effect']"
      />
    </nuxt-link>
  </div>
</template>

<script setup>
  ///// imports /////

  ///// page meta /////

  ///// props/emits /////
  const props = defineProps({
    img: {
      type: String,
      default: "svg/float.png",
    },
    aspectRatio: {
      type: Number,
      default: 1,
    },
    maxWidth: {
      type: String,
      default: "100px",
    },
    maxHeight: {
      type: String,
      default: "100px",
    },
    width: {
      type: String,
      default: "100px",
    },
    height: {
      type: String,
      default: "100px",
    },
    imgClass: {
      type: String,
      default: "rounded-full",
    },
    to: {
      type: String,
      default: "tel:02128424164",
    },
    delay: {
      type: Number,
      default: 2500,
    },
    scale: {
      type: Number,
      default: 1.05,
    },
    animationTime: {
      type: String,
      default: "2s",
    },
    rotate: {
      type: String,
      default: "5deg",
    },
    color1: {
      type: String,
      default: "hsl(173, 40%, 60%)",
    },
    color2: {
      type: String,
      default: "hsla(173, 40%, 60%, 0.007)",
    },
    color3: {
      type: String,
      default: "hsla(173, 40%, 60%, 0)",
    },
  });

  ///// refs /////
  const active = ref(false);
  ///// composables/stores /////

  ///// computed /////
  const negativeRotate = computed(() => {
    return `-${props.rotate}`;
  });

  ///// watchers /////

  ///// functions /////

  const startAnimation = () => {
    requestAnimationFrame(() => {
      active.value = true;
      setTimeout(() => {
        active.value = false;
        setTimeout(startAnimation, props.delay);
      }, 2000);
    });
  };

  ///// lifecycle /////
  onMounted(() => {
    startAnimation();
  });
</script>

<style lang="scss">
  $scale: v-bind(scale);
  $rotate: v-bind(rotate);
  $negativeRotate: v-bind(negativeRotate);
  $color1: v-bind(color1);
  $color2: v-bind(color2);
  $color3: v-bind(color3);

  .button-effect {
    .img {
      box-shadow: 0 0 0 #6fc2b9;
      transition: var(--btn-transition);
    }
    .pulse-effect {
      animation: pulse-animation v-bind(animationTime) infinite;
    }
  }

  @keyframes pulse-animation {
    0% {
      transform: rotate(0deg) scale($scale);
    }
    3% {
      transform: rotate($rotate) scale($scale);
    }
    6% {
      transform: rotate($negativeRotate) scale($scale);
    }

    9% {
      transform: rotate($rotate) scale($scale);
    }
    12% {
      transform: rotate($negativeRotate) scale($scale);
    }

    15% {
      transform: rotate($rotate) scale($scale);
    }

    18% {
      transform: rotate($negativeRotate) scale($scale);
    }

    21% {
      transform: rotate($rotate) scale($scale);
    }

    24% {
      transform: rotate($negativeRotate) scale($scale);
    }

    27% {
      transform: rotate($rotate) scale($scale);
    }

    30% {
      transform: rotate(0deg);
      box-shadow: 0 0 0 0 $color1;
    }
    60% {
      box-shadow: 0 0 0 30px $color2;
    }
    65% {
      box-shadow: 0 0 0 0 $color3;
    }
    70% {
      box-shadow: 0 0 0 0 $color1;
    }
    95% {
      box-shadow: 0 0 0 30px $color2;
    }
    100% {
      box-shadow: 0 0 0 0 $color3;
    }
  }
</style>
