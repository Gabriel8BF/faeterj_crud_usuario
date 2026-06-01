

import db from "../config/database.js"


db.run(`
    CREATE TABLE IF NOT EXISTS usuario(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    login TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL UNIQUE,
    senha TEXT NOT NULL,
    foto TEXT NOT NULL
    )
`);/**executa linhas de comando sql pra verificar se a database está rodando. usar cráses ``
boa prática, comando de SQL em maiusculo, e nome da "variavel".
id, nome, valor, tipo são atributos/colunas do banco de dados
*/


function findAllUsuarioRepository(){
        return new Promise((resolve,reject)=>{
            db.all(
                `SELECT * FROM usuario`,
                [],
                (error, rows) => {
                    if(error){
                        reject(error);
                   }else{
                        resolve(rows);
                   }
                }
            );
        });
};




function createUsuarioRepository(novoUsuario){
     return new Promise((resolve,reject)=>{


        const {
           login,
   	 email, 
    	 senha,
  	 foto
        }=novoUsuario;
       
        db.run(
            `INSERT INTO usuario(login, email, senha , foto)
            VALUES (?,?,?,?)`,
            [login, email, senha, foto],
            (error) => {
                if(error){
                    reject(error);
                }else{
                    resolve({
                        id: this.lastID
                    });
                }
            }
        );
       
    });  
};


export default{
    findAllUsuarioRepository,
    createUsuarioRepository
}

