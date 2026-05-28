const express = require("express");
const app = express();
const dotenv = require("dotenv").config();

// Middleware para log de requisições
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.use(express.static("app/public"));
app.set("view engine", "ejs");
app.set("views", "./app/views");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const routes = require("./app/routes/router");
app.use("/", routes);

app.listen(process.env.APP_PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.APP_PORT}
    \nAcesse: http://localhost:${process.env.APP_PORT}`);
});



