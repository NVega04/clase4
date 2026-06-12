import { Router } from "express";
import {
  get_estudiantes,
  post_estudiante,
  put_estudiante,
  delete_estudiante,
} from "../controllers/estudiantes.controller.js";
import validarNombre from "../middlewares/validarNombre.middleware.js";
import validarCorreo from "../middlewares/validarCorreo.middleware.js";
import validarEdad from "../middlewares/validarEdad.middleware.js";

const router = Router();

router.get("/estudiantes", get_estudiantes);
router.post("/estudiantes", validarNombre, validarCorreo, validarEdad, post_estudiante);
router.put("/estudiantes/:id", validarNombre, validarCorreo, validarEdad, put_estudiante);
router.delete("/estudiantes/:id", delete_estudiante);

export default router;
