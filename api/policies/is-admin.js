module.exports = async function (req, res, proceed) {
  if (!req.me) {
    return res.forbidden('Bạn chưa đăng nhập');
  }
  if (req.me.role !== 'admin' && req.me.role !== 'superadmin') {
    return res.forbidden('Chỉ admin hoặc superadmin mới có quyền này');
  }
  return proceed();
};
