export default function createPersistedPlugin(options = {}) {
  const key = options.key || "pinia";

  function setState(key, state, storage) {
    storage?.setItem(key, JSON.stringify(state));
  }

  function getState(key, storage) {
    const value = storage?.getItem(key);

    try {
      return typeof value === "string" ? JSON.parse(value) : value;
    } catch {
      return undefined;
    }
  }

  function mergeObjects(target, source) {
    if (!isObject(target) || !isObject(source)) {
      return cloneObject(source);
    }

    const result = cloneObject(target);

    Object.keys(source).forEach((key) => {
      if (isObject(source[key])) {
        if (!(key in target)) {
          Object.assign(result, { [key]: cloneObject(source[key]) });
        } else {
          result[key] = mergeObjects(target[key], source[key]);
        }
      } else if (Array.isArray(source[key])) {
        result[key] = source[key];
      } else {
        Object.assign(result, { [key]: source[key] });
      }
    });

    return result;
  }

  function isObject(value) {
    return value !== null && !Array.isArray(value) && typeof value === "object";
  }

  function cloneObject(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  return (context) => {
    if (typeof window == "undefined") return;

    const { store, options } = context;
    const persist = store.persist || options.persist;
    const disabled = store.disabled || options.disabled;
    if (!persist || disabled) return;

    const storeKey = `${key}-${store.$id}`;
    let storage;

    storage = window.localStorage;

    const savedState = getState(storeKey, storage);
    if (savedState) store.$patch(mergeObjects(store.$state, savedState));

    setState(storeKey, store.$state, storage);

    store.$subscribe((mutation, state) => {
      setState(storeKey, state, storage);
    });
  };
}
