/**
 * Responde cuando ninguna ruta coincide con la solicitud.
 */
export const notFoundMiddleware = (req, res) => {
  res.status(404).json({
    success: false,
    message: `No existe la ruta ${req.method} ${req.originalUrl}`
  });
};
