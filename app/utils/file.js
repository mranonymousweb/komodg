export const isValidFile = (file, supportedFormats, sizeLimit = 10000) => {
  const { size, type } = file;

  const hasSupportedType = supportedFormats.indexOf(type) > -1;

  const isValid = hasSupportedType && size <= sizeLimit;

  return isValid;
};

export const readFileAsync = (file, method = "readAsArrayBuffer") =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader[method](file);
  });

export const mergeServices = (services = {}) => {
  try {
    const serviceModules = import.meta.glob("@@/layers/*/services/index.js", {
      eager: true,
    });

    for (const path in serviceModules) {
      const module = serviceModules[path];
      Object.assign(services, module.default || module);
    }

    return services;
  } catch (error) {
    console.error("Error merging services:", error);

    return services;
  }
};
