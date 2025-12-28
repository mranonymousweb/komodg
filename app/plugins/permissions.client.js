import { showMessage } from "@/utils/messages";

export class PermissionsPlugin {
  context;
  permissions = [];
  checkedPermissions = {};

  constructor(context) {
    this.context = context;
    this.permissions = context.store?.state?.userData?.permissions ?? [];
  }

  set(permissions) {
    this.permissions = permissions;
    this.checkedPermissions = {};
  }

  /**
   * checks if user can access the entity with the specified permission
   * @param {(viewAny | view | create | update | delete | forceDelete)} permission - has <ENTITY>.<PERMISSION> pattern (example: factor.create)
   * @returns {boolean}
   */
  can(permission) {
    if (!permission) {
      showMessage(629);

      return;
    }

    permission =
      permission.split(".")?.length > 1 ? permission : `${permission}.viewAny`;

    if (this.checkedPermissions[permission] != undefined)
      return this.checkedPermissions[permission];

    const permissions = this.permissions ?? [];

    const hasPermission = permissions.some(
      (_permission) => permission == _permission,
    );

    this.checkedPermissions = {
      ...this.checkedPermissions,
      [permission]: hasPermission,
    };

    return hasPermission;
  }
}

// eslint-disable-next-line import/no-mutable-exports
let $permissions;

export { $permissions };

export default defineNuxtPlugin((app) => {
  const permissions = new PermissionsPlugin(app);
  $permissions = permissions;

  return {
    provide: {
      permissions,
    },
  };
});
