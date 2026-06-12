import { estudiantes } from "../data/estudiantes.data.js";

export const listar_estudiantes = () => {
  return estudiantes;
};

export const buscar_estudiante_por_id = (id) => {
  return estudiantes.find((e) => e.id === id);
};

export const crear_estudiante = ({ nombre, edad, correo, carrera }) => {
  const newId = estudiantes.length > 0 ? Math.max(...estudiantes.map((e) => e.id)) + 1 : 1;
  const nuevo = { id: newId, nombre, edad, correo, carrera };
  estudiantes.push(nuevo);
  return nuevo;
};

export const actualizar_estudiante = (id, datos) => {
  const index = estudiantes.findIndex((e) => e.id === id);
  if (index === -1) return null;
  estudiantes[index] = { ...estudiantes[index], ...datos, id };
  return estudiantes[index];
};

export const eliminar_estudiante = (id) => {
  const index = estudiantes.findIndex((e) => e.id === id);
  if (index === -1) return false;
  estudiantes.splice(index, 1);
  return true;
};
