export const scrollToElement = (name, refs) => {
  setTimeout(() => {
    if (name in refs) {
      if (refs[name].$el) refs[name].$el.scrollIntoView({ behavior: "smooth" });
      else refs[name].scrollIntoView({ behavior: "smooth" });
    }
  }, 200);
};

export const scrollImmediateToElementId = (id) => {
  const element = document.getElementById(id);
  if (!element) return;
  element.scrollIntoView({ behavior: "smooth" });
};

export const scrollToElementById = (id) => {
  setTimeout(() => {
    scrollImmediateToElementId(id);
  }, 500);
};
