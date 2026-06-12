const loggerMiddleware = (req, res, next) => {
  const inicio = Date.now();
  const now = new Date();
  const fecha = now.toISOString().slice(0, 10);
  const hora = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;

  res.on("finish", () => {
    const duracion = Date.now() - inicio;
    console.log(`${req.method} - ${req.originalUrl} - ${res.statusCode} - ${fecha} ${hora} - ${duracion}ms`);
  });

  next();
};

export default loggerMiddleware;
