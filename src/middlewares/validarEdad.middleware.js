const validarEdad = (req, res, next) => {
  const { edad } = req.body;

  if (edad !== undefined) {
    const num = Number(edad);
    if (isNaN(num) || num <= 0 || !Number.isInteger(num)) {
      return res.status(400).json({ mensaje: "La edad debe ser un número entero positivo" });
    }
    req.body.edad = num;
  }

  next();
};

export default validarEdad;
