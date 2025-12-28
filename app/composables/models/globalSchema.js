import { reactive } from "vue";
import { makeModel } from "@/utils/form-handler";
import { useAdminFetch } from "../admin/fetch";

export const useGlobalSchema = (_schema, skipAutoRequests = false) => {
  const model = reactive(makeModel(_schema));
  const schema = reactive(_schema);

  const { _getItems } = useAdminFetch(schema, skipAutoRequests);

  const reset = () => {
    Object.keys(schema).forEach((key) => {
      model[key] = schema[key]?.initValue ?? "";
    });
  };

  return { model, schema, _getItems, reset };
};
