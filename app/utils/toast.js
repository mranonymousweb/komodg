import { useToast } from "vue-toastification";

const _toast = useToast();

export const toast = {
  success: (message) => _toast.success(message),
  error: (message) => _toast.error(message),
  info: (message) => _toast.info(message),
  warning: (message) => _toast.warning(message),
};

// export const toast = useToast();
