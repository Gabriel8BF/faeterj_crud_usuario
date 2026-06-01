import usuarioRepository from "../repositories/usuario.repository.js";


async function findAllUsuarioService(){//async tells the code the function is async and will have to wait for some promises b4 being able to go forward
    const usuario= await usuarioRepository.findAllUsuarioRepository();// await tell the function to wait for the promise to be fulfilled
    return usuario;
}


async function createUsuarioService(novoUsuario){
    const usuario =await usuarioRepository.createUsuarioRepository(novoUsuario);
    if(!usuario){
        throw new Error("Erro ao criar novo usuario!");
    }
    return usuario;
}
export default{
    findAllUsuarioService,
    createUsuarioService
}

