const sql = require("mssql");

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,

    options: {
        instanceName: process.env.DB_INSTANCE,
        encrypt: true,
        trustServerCertificate: true
    }
};
sql.connect(dbConfig)
    .then(() => {
        console.log("SQL Server connected successfully");
    })
    .catch((err) => {
        console.error("Database connection failed:", err);
    });