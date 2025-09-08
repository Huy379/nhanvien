/**
 * Policy Mappings
 * (sails.config.policies)
 *
 * Policies are simple functions which run **before** your actions.
 *
 * For more information on configuring policies, check out:
 * https://sailsjs.com/docs/concepts/policies
 */

module.exports.policies = {
  // Mặc định cấm tất cả
  '*': false,

  // AuthController: cho phép đăng ký / login
  AuthController: {
    login: true,
    signup: true,
  },

  // Ví dụ: UserController chỉ superadmin mới truy cập
  UserController: {
    '*': 'isSuperAdmin'
  },

  // Ví dụ: CustomerController cho cả admin và superadmin
  CustomerController: {
    '*': 'isAdmin'
  }
};

