import {
  listar_estudiantes,
  buscar_estudiante_por_id,
  crear_estudiante,
  actualizar_estudiante,
  eliminar_estudiante,
} from "../services/estudiantes.service.js";

export const get_estudiantes = (req, res) => {
  const data = listar_estudiantes();
  res.json(data);
};

export const post_estudiante = (req, res) => {
  const { nombre, edad, correo, carrera } = req.body;

  if (!nombre || !edad || !correo || !carrera) {
    return res.status(400).json({ mensaje: "nombre, edad, correo y carrera son requeridos" });
  }

  const nuevo = crear_estudiante({ nombre, edad, correo, carrera });
  res.status(201).json({ mensaje: "Estudiante creado", data: nuevo });
};

export const put_estudiante = (req, res) => {
  const { id } = req.params;
  const { nombre, edad, correo, carrera } = req.body;

  if (!id || isNaN(id)) {
    return res.status(400).json({ mensaje: "ID inválido" });
  }

  const actualizado = actualizar_estudiante(Number(id), { nombre, edad, correo, carrera });

  if (!actualizado) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }

  res.json({ mensaje: "Estudiante actualizado", data: actualizado });
};

export const delete_estudiante = (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    return res.status(400).json({ mensaje: "ID inválido" });
  }

  const eliminado = eliminar_estudiante(Number(id));

  if (!eliminado) {
    return res.status(404).json({ mensaje: "Estudiante no encontrado" });
  }

  res.json({ mensaje: "Estudiante eliminado" });
};
