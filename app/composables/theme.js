const useTheme = () => {
  const getTheme = () => {
    if (typeof window === "undefined") return "light";

    return localStorage.getItem("theme") || "light";
  };

  const setTheme = (theme) => {
    if (typeof window == "undefined") return;

    localStorage.setItem("theme", theme);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
  };

  const toggleTheme = () => {
    const currentTheme = getTheme();
    const newTheme = currentTheme === "light" ? "dark" : "light";
    setTheme(newTheme);
  };

  const initTheme = () => {
    if (typeof window === "undefined") return;

    setTheme(getTheme());
  };

  return {
    getTheme,
    setTheme,
    toggleTheme,
    initTheme,
  };
};

export { useTheme };
