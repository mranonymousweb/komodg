import { ref, computed } from "vue";
import { useServices } from "@/services";
import { generateError, generateResponse } from "@/constants/response-handler";
import { capitalizeFirstLetter, pluralize } from "@/utils/string";
import { useUserStore } from "@/stores/user";

export function useGlobalApi(model, hasToast = true) {
  if (!model) throw 633;

  const services = useServices();

  const modelLower = model[0].toLowerCase() + model.slice(1);

  const pascalCaseModel = capitalizeFirstLetter(modelLower);

  const pluralModel = pluralize(modelLower);

  const pascalPluralModel = capitalizeFirstLetter(pluralModel);

  const dataNames = Object.freeze({
    localLoading: `localLoading${pascalCaseModel}`,
    model: modelLower,
    models: pluralModel,
    modelsPage: `${pluralModel}Page`,
    modelsPagesLength: `${pluralModel}PagesLength`,
    loading: `loading${pascalCaseModel}`,
  });

  const methodNames = Object.freeze({
    getModel: `get${pascalCaseModel}`,
    getModels: `get${pascalPluralModel}`,
    getUserModels: `getUser${pascalPluralModel}`,
    getAllModels: `getAll${pascalPluralModel}`,
    createModel: `create${pascalCaseModel}`,
    updateModel: `update${pascalCaseModel}`,
    destroyModel: `destroy${pascalCaseModel}`,
    callModel: "call",
  });

  // if (import.meta.client) {
  //   console.log(`%c---------${model} Composable---------`, "color: green;");

  //   console.log(
  //     `%cPROGRAMMER TIPS: ${model} Composable | pascalCaseModel = '${pascalCaseModel}' | pluralModel = '${pluralModel}' | pascalPluralModel = '${pascalPluralModel}'`,
  //     "background: #4a08b4; color: white; padding: 8px;",
  //   );

  //   console.log(
  //     `%cPROGRAMMER TIPS: ${model} Composable | data = `,
  //     "background: #671c96; color: white; padding: 8px;",
  //     Object.values(dataNames),
  //   );

  //   console.log(
  //     `%cPROGRAMMER TIPS: ${model} Composable | methods = `,
  //     "background: #9328d7; color: white; padding: 8px;",
  //     Object.values(methodNames),
  //   );
  // }

  const rnd = `-${Math.ceil(Math.random() * 100)}`;

  const state = {
    [dataNames.localLoading]: useState(dataNames.localLoading + rnd, () => 0),
    [dataNames.model]: useState(dataNames.model + rnd, () => ({})),
    [dataNames.models]: useState(dataNames.models + rnd, () => []),
    [dataNames.modelsPage]: useState(dataNames.modelsPage + rnd, () => 1),
    [dataNames.modelsPagesLength]: useState(
      dataNames.modelsPagesLength + rnd,
      () => 1,
    ),
  };

  const loading = computed({
    get: () =>
      import.meta.server ? false : state[dataNames.localLoading].value > 0,
    set: (isLoading) => {
      if (import.meta.server) return;

      state[dataNames.localLoading].value += isLoading
        ? 1
        : state[dataNames.localLoading].value > 0
          ? -1
          : 0;
    },
  });

  const methods = {
    async [methodNames.getModel](id, params = {}, method = "get") {
      try {
        loading.value = true;

        const response = await services[modelLower][method](id, {
          ...params,
        });

        state[dataNames.model].value = response.data;

        return generateResponse(response);
      } catch (error) {
        return generateError(error, hasToast);
      } finally {
        loading.value = false;
      }
    },

    async [methodNames.getModels](page = 1, params = {}, method = "get") {
      try {
        loading.value = true;

        const response = await services[modelLower][method](null, {
          ...params,
          page,
        });

        state[dataNames.models].value = response.data.data;
        state[dataNames.modelsPage].value = page;
        state[dataNames.modelsPagesLength].value =
          response.data.meta?.last_page || response.data.last_page;

        return generateResponse(response);
      } catch (error) {
        return generateError(error, hasToast);
      } finally {
        loading.value = false;
      }
    },

    async [methodNames.getUserModels](
      page = 1,
      params = {},
      method = "get",
      // method = "getUser",
    ) {
      try {
        loading.value = true;

        const userStore = useUserStore();

        if (!userStore.user?.id) throw 635;

        const response = await services[modelLower][method](null, {
          ...params,
          conditions: {
            ...(params.conditions || {}),
            create_by: userStore.user?.id,
          },
          page,
        });

        state[dataNames.models].value = params.noPaginate
          ? response.data
          : response.data?.data;
        state[dataNames.modelsPage].value = page;
        state[dataNames.modelsPagesLength].value = params.noPaginate
          ? 1
          : response.data.last_page;

        return generateResponse(response);
      } catch (error) {
        return generateError(error, hasToast);
      } finally {
        loading.value = false;
      }
    },

    async [methodNames.getAllModels](params = {}, method = "get") {
      try {
        loading.value = true;

        const response = await services[modelLower][method](null, {
          ...params,
          noPaginate: true,
        });

        state[dataNames.models].value = response.data;

        return generateResponse(response);
      } catch (error) {
        return generateError(error, hasToast);
      } finally {
        loading.value = false;
      }
    },

    async [methodNames.createModel](
      data,
      method = "create",
      _hasToast = hasToast,
    ) {
      try {
        loading.value = true;

        const response = await services[modelLower][method](data);

        if (_hasToast) showMessage(1004);

        return generateResponse(response);
      } catch (error) {
        return generateError(error, hasToast);
      } finally {
        loading.value = false;
      }
    },

    async [methodNames.updateModel](
      data,
      id,
      method = "update",
      _hasToast = hasToast,
    ) {
      try {
        loading.value = true;

        const response = await services[modelLower][method](data, id);

        state[dataNames.models].value = response.data;

        if (_hasToast) showMessage(1006);

        return generateResponse(response);
      } catch (error) {
        return generateError(error, hasToast);
      } finally {
        loading.value = false;
      }
    },

    async [methodNames.destroyModel](
      id,
      method = "destroy",
      _hasToast = hasToast,
    ) {
      try {
        loading.value = true;

        const response = await services[modelLower][method](id);

        if (_hasToast) showMessage(1005);

        return generateResponse(response);
      } catch (error) {
        return generateError(error, hasToast);
      } finally {
        loading.value = false;
      }
    },

    async [methodNames.callModel](method, ...args) {
      try {
        if (!services[model] || typeof services[model][method] != "function")
          throw new Error(
            `هشدار به برنامه نویس: متد "${method}" در مدل "${model}" پیدا نشد.`,
          );

        loading.value = true;

        const response = await services[model][method](...args);

        return generateResponse(response);
      } catch (error) {
        return generateError(error, hasToast);
      } finally {
        loading.value = false;
      }
    },
  };

  return {
    [dataNames.loading]: loading ?? ref(false),
    dataNames,
    methodNames,
    ...state,
    ...methods,
  };
}
