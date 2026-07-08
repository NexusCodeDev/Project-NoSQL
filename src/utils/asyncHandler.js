/**
 * Envuelve controladores async para delegar errores al middleware final.
 */
export const asyncHandler = (handler) => {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
};
