import api from './axiosConfig';

// 权限资源相关API
export const permissionService = {
  // 获取所有权限资源
  getAllResources: () => {
    return api.get('/api/permissions/list');
  },

  // 获取权限资源详情
  getResourceById: (id) => {
    return api.get(`/api/permissions/${id}`);
  },

  // 添加权限资源
  addResource: (resourceData) => {
    return api.post('/api/permissions', resourceData);
  },

  // 更新权限资源
  updateResource: (id, resourceData) => {
    return api.put(`/api/permissions/${id}`, resourceData);
  },

  // 删除权限资源
  deleteResource: (id) => {
    return api.delete(`/api/permissions/${id}`);
  },

  // 获取权限资源树结构
  getResourceTree: () => {
    return api.get('/api/permissions/tree');
  }
};

// 角色相关API
export const roleService = {
  // 获取所有角色
  getAllRoles: () => {
    return api.get('/api/roles/list');
  },

  // 获取角色详情
  getRoleById: (id) => {
    return api.get(`/api/roles/${id}`);
  },

  // 添加角色
  addRole: (roleData) => {
    return api.post('/api/roles', roleData);
  },

  // 更新角色
  updateRole: (id, roleData) => {
    return api.put(`/api/roles/${id}`, roleData);
  },

  // 删除角色
  deleteRole: (id) => {
    return api.delete(`/api/roles/${id}`);
  },

  // 给角色分配权限
  assignPermissionsToRole: (roleId, permissionIds) => {
    return api.post(`/api/roles/${roleId}/permissions`, { permissionIds });
  },

  // 获取角色的权限
  getRolePermissions: (roleId) => {
    return api.get(`/api/roles/${roleId}/permissions`);
  }
};

// 管理员用户相关API
export const adminUserService = {
  // 获取所有管理员用户
  getAllUsers: () => {
    return api.get('/api/users');
  },

  // 获取用户详情
  getUserById: (id) => {
    return api.get(`/api/users/${id}`);
  },

  // 添加用户
  addUser: (userData) => {
    return api.post('/api/users', userData);
  },

  // 更新用户
  updateUser: (id, userData) => {
    return api.put(`/api/users/${id}`, userData);
  },

  // 删除用户
  deleteUser: (id) => {
    return api.delete(`/api/users/${id}`);
  },

  // 更新用户状态
  updateUserStatus: (id, status) => {
    return api.patch(`/admin/users/${id}/status`, { status });
  },

  // 给用户分配角色
  assignRolesToUser: (userId, roleIds) => {
    return api.post(`/admin/users/${userId}/roles`, { roleIds });
  },

  // 获取用户的角色
  getUserRoles: (userId) => {
    return api.get(`/admin/users/${userId}/roles`);
  }
};
