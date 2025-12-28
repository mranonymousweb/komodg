export const useSticky = (paddingTop = 20) => {
  const stickyRef = ref(null);
  const stickyContainerRef = ref(null);
  const top = ref(0);

  let resizeObserver = null;

  const setPosition = (childEl) => {
    if (!stickyContainerRef.value || !childEl.value?.$el) return;

    const profileEl = childEl.value.$el;
    const viewportHeight = window.innerHeight;
    const offsetHeight = profileEl.offsetHeight;

    if (offsetHeight <= viewportHeight) top.value = 0;
    else top.value = -(offsetHeight - viewportHeight + paddingTop);
  };

  onMounted(() => {
    setTimeout(() => {
      setPosition(stickyRef);

      window.addEventListener("resize", setPosition);

      if (stickyRef.value?.$el) {
        resizeObserver = new ResizeObserver(setPosition);
        resizeObserver.observe(stickyRef.value.$el);
      }
    }, 250);
  });

  onBeforeUnmount(() => {
    window.removeEventListener("resize", setPosition);

    if (resizeObserver && stickyRef.value?.$el) {
      resizeObserver.unobserve(stickyRef.value.$el);
      resizeObserver.disconnect();
    }
  });

  return {
    top,
    stickyRef,
    stickyContainerRef,
  };
};
