

import usuarioController from "../controllers/usuario.controller.js";
import { Router } from "express";


const usuarioRoutes = Router();


usuarioRoutes.get("/usuarios",usuarioController.findAllUsuarioController);
usuarioRoutes.get("/usuarios/:id", usuarioController.findUsuarioByIdController);
usuarioRoutes.post("/usuarios",usuarioController.createUsuarioController);
usuarioRoutes.put("/usuarios/:id",usuarioController.updateUsuarioController);
usuarioRoutes.delete("/usuarios/:id",usuarioController.deleteUsuarioController);


export default usuarioRoutes;



