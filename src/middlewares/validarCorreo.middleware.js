const validarCorreo = (req, res, next) => {
  const { correo } = req.body;

  if (correo !== undefined) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (typeof correo !== "string" || !regex.test(correo.trim())) {
      return res.status(400).json({ mensaje: "Correo electrónico inválido" });
    }
    req.body.correo = correo.trim().toLowerCase();
  }

  next();
};

export default validarCorreo;
