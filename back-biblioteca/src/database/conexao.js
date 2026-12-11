// Faz a ponte entre a aplicação e o banco de dados MySQL: carrega as credenciais
// de acesso do arquivo .env e cria um grupo de conexões prontas para o sistema usar.
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const connection = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

export default connection;