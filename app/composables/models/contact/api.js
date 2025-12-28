import { useGlobalApi } from "@/composables/models/globalApi";

const model = "contact";

/**
 * @typedef {Object} contactApi
 *
 * VARIABLES =>
 * @property {Ref<boolean>}   loadingContact - Indicates if contact is loading
 * @property {Ref<Object>}    contact - contact data
 * @property {Ref<Array>}     contacts - contact list
 * @property {Ref<number>}    contactsPage - current page for contact list (if it's noPaginated)
 * @property {Ref<number>}    contactsPagesLength - contact list (if it's noPaginated)
 *
 * METHODS =>
 * @property {function}       getContact - get a single contact
 * @property {function}       getContacts - get a list of contacts
 * @property {function}       getUserContacts - get a list contacts which are created by current user
 * @property {function}       getAllContacts - get a noPaginated list of contacts
 * @property {function}       createContact - create a contact
 * @property {function}       updateContact - update a contact
 * @property {function}       destroyContact - delete a contact
 */

/**
 * @returns {contactApi} - An object with properties and functions based on the model
 */

export const useContactApi = () => {
  const modelApi = useGlobalApi(model);

  return {
    ...modelApi,
  };
};
