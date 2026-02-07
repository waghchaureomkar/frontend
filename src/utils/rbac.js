/**
 * Role-Based Access Control (RBAC) Utility
 * Define roles, permissions, and access control logic
 */

// Define application roles
export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MANAGER: 'manager',
  USER: 'user',
  GUEST: 'guest',
};

// Define application permissions
export const PERMISSIONS = {
  // User Management
  CREATE_USER: 'create_user',
  READ_USER: 'read_user',
  UPDATE_USER: 'update_user',
  DELETE_USER: 'delete_user',

  // Content Management
  CREATE_CONTENT: 'create_content',
  READ_CONTENT: 'read_content',
  UPDATE_CONTENT: 'update_content',
  DELETE_CONTENT: 'delete_content',

  // Settings
  VIEW_SETTINGS: 'view_settings',
  EDIT_SETTINGS: 'edit_settings',

  // Dashboard
  VIEW_DASHBOARD: 'view_dashboard',
  VIEW_ANALYTICS: 'view_analytics',

  // Reports
  VIEW_REPORTS: 'view_reports',
  EXPORT_REPORTS: 'export_reports',
};

// Map roles to their permissions
const ROLE_PERMISSIONS = {
  [ROLES.SUPER_ADMIN]: Object.values(PERMISSIONS), // All permissions

  [ROLES.ADMIN]: [
    PERMISSIONS.CREATE_USER,
    PERMISSIONS.READ_USER,
    PERMISSIONS.UPDATE_USER,
    PERMISSIONS.DELETE_USER,
    PERMISSIONS.CREATE_CONTENT,
    PERMISSIONS.READ_CONTENT,
    PERMISSIONS.UPDATE_CONTENT,
    PERMISSIONS.DELETE_CONTENT,
    PERMISSIONS.VIEW_SETTINGS,
    PERMISSIONS.EDIT_SETTINGS,
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.EXPORT_REPORTS,
  ],

  [ROLES.MANAGER]: [
    PERMISSIONS.READ_USER,
    PERMISSIONS.UPDATE_USER,
    PERMISSIONS.CREATE_CONTENT,
    PERMISSIONS.READ_CONTENT,
    PERMISSIONS.UPDATE_CONTENT,
    PERMISSIONS.VIEW_SETTINGS,
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.VIEW_REPORTS,
  ],

  [ROLES.USER]: [
    PERMISSIONS.READ_USER,
    PERMISSIONS.READ_CONTENT,
    PERMISSIONS.VIEW_DASHBOARD,
  ],

  [ROLES.GUEST]: [
    PERMISSIONS.READ_CONTENT,
  ],
};

/**
 * Check if a user role has a specific permission
 * @param {string} userRole - User's role
 * @param {string} permission - Permission to check
 * @returns {boolean} - True if user has permission
 */
export const hasPermission = (userRole, permission) => {
  if (!userRole) return false;

  const permissions = ROLE_PERMISSIONS[userRole] || [];
  return permissions.includes(permission);
};

/**
 * Check if user can access a resource
 * @param {string} userRole - User's role
 * @param {string} requiredPermission - Required permission
 * @returns {boolean} - True if user can access
 */
export const canAccess = (userRole, requiredPermission) => {
  return hasPermission(userRole, requiredPermission);
};

/**
 * Check if user has any of the specified permissions
 * @param {string} userRole - User's role
 * @param {array} permissions - Array of permissions
 * @returns {boolean} - True if user has at least one permission
 */
export const hasAnyPermission = (userRole, permissions = []) => {
  if (!userRole || !permissions.length) return false;

  return permissions.some(permission => hasPermission(userRole, permission));
};

/**
 * Check if user has all specified permissions
 * @param {string} userRole - User's role
 * @param {array} permissions - Array of permissions
 * @returns {boolean} - True if user has all permissions
 */
export const hasAllPermissions = (userRole, permissions = []) => {
  if (!userRole || !permissions.length) return false;

  return permissions.every(permission => hasPermission(userRole, permission));
};

/**
 * Get all permissions for a role
 * @param {string} userRole - User's role
 * @returns {array} - Array of permissions
 */
export const getRolePermissions = (userRole) => {
  return ROLE_PERMISSIONS[userRole] || [];
};

/**
 * Check if role is admin or higher
 * @param {string} userRole - User's role
 * @returns {boolean} - True if admin or super admin
 */
export const isAdmin = (userRole) => {
  return [ROLES.ADMIN, ROLES.SUPER_ADMIN].includes(userRole);
};

/**
 * Check if role is super admin
 * @param {string} userRole - User's role
 * @returns {boolean} - True if super admin
 */
export const isSuperAdmin = (userRole) => {
  return userRole === ROLES.SUPER_ADMIN;
};

export default {
  ROLES,
  PERMISSIONS,
  hasPermission,
  canAccess,
  hasAnyPermission,
  hasAllPermissions,
  getRolePermissions,
  isAdmin,
  isSuperAdmin,
};
