/**
 * is-logged-in
 *
 * A simple policy that allows any request from an authenticated user.
 *
 * For more about how to use policies, see:
 *   https://sailsjs.com/config/policies
 *   https://sailsjs.com/docs/concepts/policies
 *   https://sailsjs.com/docs/concepts/policies/access-control-and-permissions
 */
module.exports = async function (req, res, proceed) {
  if (!req.session.userId) {
    return res.forbidden('Bạn chưa đăng nhập');
  }

  let user = await User.findOne({ id: req.session.userId });
  if (!user) {
    return res.forbidden('Không tìm thấy user');
  }

  req.me = user; // gắn vào req.me để các policies khác dùng
  return proceed();
};

