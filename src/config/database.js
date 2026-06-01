import sqlite3 from "sqlite3";


const db = new sqlite3.Database('database.sqlite'/**nome do arquivo do banco de dados 1º parametro*/,
    (error)=>{
        if(error){
            console.log("Erro ao conectar ao banco de dados.",error.message);
        }else{
            console.log("Conectado ao banco de dados com sucesso.");
        }
    }
);


export default db; //exportar a variável
