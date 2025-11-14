import { Sequelize } from "sequelize";

import dotenv from "dotenv";
dotenv.config({ path: ".env" });

const DB_HOST = process.env.MARIADB_DB_HOST || "";
const DB_PORT = parseInt(process.env.MARIADB_DB_PORT || "");
const DB_USER = process.env.MARIADB_USER || "";
const DB_PASSWORD = process.env.MARIADB_PASSWORD || "";
const DB_NAME = process.env.MARIADB_DB_NAME || "";

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    dialect: "mariadb",
    host: DB_HOST,
    port: DB_PORT,
    define: {
        timestamps: false,
    },
    logging: false,
});

export default sequelize;