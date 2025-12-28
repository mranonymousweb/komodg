import { useGlobalApi } from "@/composables/models/globalApi";
import { useServices } from "@/services";
import { useUserStore } from "@/stores/user";
import { Constants } from "@/constants/global-constants";
import { generateError, generateResponse } from "@/constants/response-handler";

const model = "user";

/**
 * @typedef {Object} UserApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingUser - Indicates if user is loading
 * @property {Ref<Object>}    user - user data
 * @property {Ref<Object>}    profile - profile data
 * @property {Ref<Array>}     users - user list
 * @property {Ref<number>}    userPage - current page for user list (if it's noPaginated)
 * @property {Ref<number>}    userPagesLength - user list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       setLoadingUser - set loading
 *
 * @property {function}       uploadVoice - uploadVoice
 * @property {function}       getUser - get a single user
 * @property {function}       getUsers - get a list of users
 * @property {function}       getAllUsers - get a noPaginated list of users
 * @property {function}       createUser - create a user
 * @property {function}       updateUser - update a user
 * @property {function}       destroyUser - delete a user
 * @property {function}       loginCellPass - login with cellphone and password
 * @property {function}       authenticate - authenticate user
 * @property {function}       recoveryPassword - recovery password
 * @property {function}       googleRedirect - redirect to google page
 * @property {function}       googleCallback - google callback to set token and user
 * @property {function}       getUserTransaction - get user transactions list
 * @property {function}       getProfile - get user profile
 *
 */

/**
 * @returns {UserApi} - An object with properties and functions based on the model
 */

export const useUserApi = () => {
  const modelApi = useGlobalApi(model);

  const services = useServices();
  const profile = ref({});
  const userStore = useUserStore();

  const setUserMetaData = (user) => {
    const tokenCookie = useCookie(`${Constants.STORE_KEY}-token`, {
      maxAge: user.expires_in || 7 * 24 * 60 * 60, // 7 days in seconds
      path: "/",
      secure: true,
      sameSite: "strict",
    });

    tokenCookie.value = {
      token: user.token,
      expires_in: user.expires_in,
    };

    userStore.setUser({
      ...(userStore.user || {}),
      ...(user || {}),
      roleName: user.roles?.[0]?.name,
    });
  };

  return {
    ...modelApi,
    profile,
    loginCellPass: async ({ cellphone, password }) => {
      try {
        modelApi.loadingUser.value = true;

        let data = new FormData();

        data.append("cellphone", cellphone);
        data.append("password", password);

        const response = await services.authenticate.create(data);

        setUserMetaData(response.data);

        showMessage(1002);

        const router = useRouter();
        router.replace("/admin/dashboard");

        return generateResponse(response);
      } catch (error) {
        return generateError(error);
      } finally {
        modelApi.loadingUser.value = false;
      }
    },

    authenticate: async (cellphone, password, otp, isPassword) => {
      try {
        modelApi.loadingUser.value = true;

        let data = new FormData();
        data.append("cellphone", cellphone);

        if (isPassword) data.append("password", password);
        else data.append("code", otp);

        const response = await services.authenticate.create(data);

        setUserMetaData(response.data);

        return generateResponse(response);
      } catch (error) {
        return generateError(error);
      } finally {
        modelApi.loadingUser.value = false;
      }
    },

    recoveryPassword: async (model) => {
      try {
        modelApi.loadingUser.value = true;

        const response = await services.user.recovery(model);

        return generateResponse(response);
      } catch (error) {
        return generateError(error);
      } finally {
        modelApi.loadingUser.value = false;
      }
    },
    getProfile: async (code) => {
      const response = await modelApi.call("getProfile", code);

      if (response.failed) return;

      profile.value = response.data;

      return response;
    },
    googleRedirect: async () => {
      const response = await modelApi.call("googleRedirect");

      if (response.failed) return;

      window.open(response.data.auth_url, "_self");

      showMessage(1015);

      return response;
    },

    googleCallback: async (data) => {
      const response = await modelApi.call("googleCallback", postPrepare(data));

      if (response.failed) return;

      setUserMetaData({
        ...response.data[0],
        ...response.data[1],
      });

      const router = useRouter();

      if (response.data?.[1]?.full_name) router.replace("/login?step=3");
      else router.replace("/panel/dashboard");

      return response;
    },

    uploadVoice: async (params) => {
      const response = await modelApi.call("uploadVoice", params);

      if (response.failed) return;

      modelApi.user.value = response.data;

      return response;
    },
  };
};
