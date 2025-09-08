/**
 * is-super-admin
 *
 * A simple policy that blocks requests from non-super-admins.
 *
 * For more about how to use policies, see:
 *   https://sailsjs.com/config/policies
 *   https://sailsjs.com/docs/concepts/policies
 *   https://sailsjs.com/docs/concepts/policies/access-control-and-permissions
 */
module.exports = async function (req, res, proceed) {
  if (!req.me) {
    return res.forbidden('Bạn chưa đăng nhập');
  }
  if (req.me.role !== 'superadmin') {
    return res.forbidden('Chỉ superadmin mới có quyền này');
  }
  return proceed();
};
