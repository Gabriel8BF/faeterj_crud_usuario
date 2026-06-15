import usuarioRepository from "../repositories/usuario.repository.js";

async function findAllUsuarioService(){//async tells the code the function is async and will have to wait for some promises b4 being able to go forward
    const usuario= await usuarioRepository.findAllUsuarioRepository();// await tell the function to wait for the promise to be fulfilled
    return usuario;
}

async function findUsuarioByIdService(id) {
    const usuario = await usuarioRepository.findUsuarioByIdRepository(id);

    if (!usuario) {
        throw new Error("Usuario não encontrado!");
    }

    return usuario;
}

async function createUsuarioService(novoUsuario){
    const usuario =await usuarioRepository.createUsuarioRepository(novoUsuario);
    
    if(!usuario){
        throw new Error("Erro ao criar novo usuario!");
    }
    return usuario;
}

async function updateUsuarioService(id, usuarioAtualizado) {
    const usuario = await usuarioRepository.findUsuarioByIdRepository(id);

    if (!usuario) {
        throw new Error("Usuario não encontrado!");
    }

    const usuarioRetorno = await usuarioRepository.updateUsuarioRepository(id, usuarioAtualizado);
    
    if (!usuarioRetorno) {
        throw new Error("Erro ao atualizar o usuario!");
    }

    return usuarioRetorno;
}

async function deleteUsuarioService(id) {
    const usuario = await usuarioRepository.findUsuarioByIdRepository(id);

    if (!usuario){
        throw new Error("Produto não encontrado");
    }

    const mensagemRetorno =await usuarioRepository.deleteUsuarioRepository(id);

    if (!mensagemRetorno) {
        throw new Error("Erro ao deletar produto!")
    }
    return mensagemRetorno;
}

export default{
    findAllUsuarioService,
    createUsuarioService,
    findUsuarioByIdService,
    updateUsuarioService,
    deleteUsuarioService
}

