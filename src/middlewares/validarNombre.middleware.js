const validarNombre = (req, res, next) => {
  const { nombre } = req.body;

  if (nombre !== undefined) {
    if (typeof nombre !== "string" || nombre.trim() === "") {
      return res.status(400).json({ mensaje: "El nombre es requerido y no puede estar vacío" });
    }
    req.body.nombre = nombre.trim();
  }

  next();
};

export default validarNombre;
