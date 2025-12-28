import { useGlobalApi } from "@/composables/models/globalApi";
import { useCartStore } from "@/stores/cart";

const model = "payment";

/**
 * @typedef {Object} paymentApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingPayment - Indicates if payment is loading
 * @property {Ref<Object>}    payment - payment data
 * @property {Ref<Array>}     payments - payment list
 * @property {Ref<number>}    paymentsPage - current page for payment list (if it's noPaginated)
 * @property {Ref<number>}    paymentsPagesLength - payment list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingPayment - set loading
 *
 * @property {function}       getPayment - get a single payment
 * @property {function}       getPayments - get a list of payments
 * @property {function}       getPaymentsType - get a list of payments type
 * @property {function}       getUserPayments - get a list payments which are created by current user
 * @property {function}       getAllPayments - get a noPaginated list of payments
 * @property {function}       createPayment - create a payment
 * @property {function}       updatePayment - update a payment
 * @property {function}       destroyPayment - delete a payment
 * @property {function}       verify - verify a payment
 * @property {function}       payHrPrice - go to pay portal from hr landing
 */

/**
 * @returns {paymentApi} - An object with properties and functions based on the model
 */

export const usePaymentApi = () => {
  const modelApi = useGlobalApi(model);
  const cartStore = useCartStore();
  const router = useRouter();

  return {
    ...modelApi,

    getPaymentsType: async () => {
      const response = await modelApi.call("getType");

      if (response.failed) return;

      modelApi.payments.value = response.data.data;

      return response;
    },

    verify: async (
      cartId,
      onWallet = (data) => {
        router.push(`/payments/${data.id}?token=${data.token}`);
      },
    ) => {
      try {
        modelApi.loadingPayment = true;
        const response = await modelApi.call("verify", {
          cart_id: cartId,
        });

        if (response.failed) return;

        cartStore.removeData();

        if (response.data.gateway == "wallet") {
          onWallet(response.data);
        } else if (response.data?.method == "POST") {
          toast.info("درحال انتقال به درگاه");

          const form = document.createElement("form");
          form.method = "POST";
          form.action = "https://sepehr.shaparak.ir:8080";

          const hiddenTokenInput = document.createElement("input");
          hiddenTokenInput.type = "hidden";
          hiddenTokenInput.name = "token";
          hiddenTokenInput.value = response.data?.inputs?.token;

          form.appendChild(hiddenTokenInput);

          const hiddenTerminalIdInput = document.createElement("input");
          hiddenTerminalIdInput.type = "hidden";
          hiddenTerminalIdInput.name = "TerminalID";
          hiddenTerminalIdInput.value = response.data.inputs.terminalID;
          form.appendChild(hiddenTerminalIdInput);

          document.body.appendChild(form);
          form.submit();
        } else {
          toast.info("در حال انتقال به درگاه");
          window.open(response.data.action, "_self");
        }
      } catch (error) {
        showError(error);
      } finally {
        modelApi.loadingPayment = false;
      }
    },
    payHrPrice: async (params) => {
      const response = await modelApi.call("payHrPrice", params);

      if (response.failed) return;

      modelApi.payment.value = response.data;

      return response;
    },
    getReservation: async (params) => {
      const response = await modelApi.call("getReservation", params);

      if (response.failed) return;

      modelApi.payments.value = response.data;

      return response;
    },
  };
};
