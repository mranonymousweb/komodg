<template>
  <transition
    :name="props.name"
    @before-appear="beforeAppear"
    @appear="appear"
    @after-appear="afterAppear"
    @appear-cancelled="appearCancelled"
    @before-enter="beforeEnter"
    @enter="enter"
    @after-enter="afterEnter"
    @enter-cancelled="enterCancelled"
    @before-leave="beforeLeave"
    @leave="leave"
    @after-leave="afterLeave"
    @leave-cancelled="leaveCancelled"
  >
    <slot />
  </transition>
</template>

<script setup>
  const props = defineProps({
    name: {
      type: String,
      default: "collapse",
    },
    dimension: {
      type: String,
      default: "height",
      validator: (value) => ["height", "width"].includes(value),
    },
    duration: {
      type: Number,
      default: 300,
    },
    easing: {
      type: String,
      default: "ease-in-out",
    },
  });

  const cachedStyles = ref(null);

  const transition = computed(() => {
    if (!cachedStyles.value) return "";

    return Object.keys(cachedStyles.value)
      .map(
        (key) =>
          `${convertToCssProperty(key)} ${props.duration}ms ${props.easing}`,
      )
      .join(", ");
  });

  watch(
    () => props.dimension,
    () => {
      clearCachedDimensions();
    },
  );

  const clearCachedDimensions = () => {
    cachedStyles.value = null;
  };

  const beforeAppear = () => {};
  const appear = () => {};
  const afterAppear = () => {};
  const appearCancelled = () => {};
  const beforeEnter = () => {};

  const enter = (el, done) => {
    detectAndCacheDimensions(el);

    setClosedDimensions(el);
    hideOverflow(el);
    forceRepaint(el);
    setTransition(el);
    setOpenedDimensions(el);

    setTimeout(done, props.duration);
  };

  const afterEnter = (el) => {
    unsetOverflow(el);
    unsetTransition(el);
    unsetDimensions(el);
    clearCachedDimensions();
  };

  const enterCancelled = () => {};

  const beforeLeave = () => {};

  const leave = (el, done) => {
    detectAndCacheDimensions(el);

    setOpenedDimensions(el);
    hideOverflow(el);
    forceRepaint(el);
    setTransition(el);
    setClosedDimensions(el);

    setTimeout(done, props.duration);
  };

  const afterLeave = (el) => {
    unsetOverflow(el);
    unsetTransition(el);
    unsetDimensions(el);
    clearCachedDimensions();
  };

  const leaveCancelled = () => {};

  const detectAndCacheDimensions = (el) => {
    if (cachedStyles.value) return;

    const visibility = el.style.visibility;
    const display = el.style.display;

    el.style.visibility = "hidden";
    el.style.display = "";

    cachedStyles.value = detectRelevantDimensions(el);

    el.style.visibility = visibility;
    el.style.display = display;
  };

  const detectRelevantDimensions = (el) => {
    if (props.dimension === "height") {
      return {
        height: el.offsetHeight + "px",
        paddingTop: el.style.paddingTop || getCssValue(el, "padding-top"),
        paddingBottom:
          el.style.paddingBottom || getCssValue(el, "padding-bottom"),
      };
    }

    if (props.dimension === "width") {
      return {
        width: el.offsetWidth + "px",
        paddingLeft: el.style.paddingLeft || getCssValue(el, "padding-left"),
        paddingRight: el.style.paddingRight || getCssValue(el, "padding-right"),
      };
    }

    return {};
  };

  const setTransition = (el) => {
    el.style.transition = transition.value;
  };

  const unsetTransition = (el) => {
    el.style.transition = "";
  };

  const hideOverflow = (el) => {
    el.style.overflow = "hidden";
  };

  const unsetOverflow = (el) => {
    el.style.overflow = "";
  };

  const setClosedDimensions = (el) => {
    Object.keys(cachedStyles.value).forEach((key) => {
      el.style[key] = "0";
    });
  };

  const setOpenedDimensions = (el) => {
    Object.keys(cachedStyles.value).forEach((key) => {
      el.style[key] = cachedStyles.value[key];
    });
  };

  const unsetDimensions = (el) => {
    Object.keys(cachedStyles.value).forEach((key) => {
      el.style[key] = "";
    });
  };

  const forceRepaint = (el) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-expressions
    getComputedStyle(el)[props.dimension];
  };

  const getCssValue = (el, style) => {
    return getComputedStyle(el, null).getPropertyValue(style);
  };

  const convertToCssProperty = (style) => {
    const upperChars = style.match(/([A-Z])/g);

    if (!upperChars) {
      return style;
    }

    for (let i = 0, n = upperChars.length; i < n; i++) {
      style = style.replace(
        new RegExp(upperChars[i]),
        "-" + upperChars[i].toLowerCase(),
      );
    }

    if (style.slice(0, 1) === "-") {
      style = style.slice(1);
    }

    return style;
  };
</script>
