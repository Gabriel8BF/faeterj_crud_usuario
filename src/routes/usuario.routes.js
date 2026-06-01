

import usuarioController from "../controllers/usuario.controller.js";
import { Router } from "express";


const usuarioRoutes = Router();


usuarioRoutes.get("/usuarios",usuarioController.findAllUsuarioController);
usuarioRoutes.post("/usuarios",usuarioController.createUsuarioController);

export default usuarioRoutes;

