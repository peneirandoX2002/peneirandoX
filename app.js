const express = require("express");
const path = require("path");
const app = express();
const porta = 3000;

// Arquivos estáticos (css, js, imagens) - servidos a partir da raiz "/"
// Ex.: /css/style.css  ->  app/public/css/style.css
app.use(express.static(path.join(__dirname, "app", "public")));

// EJS como mecanismo de renderização
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "app", "views"));

// Parsers de payload - SEMPRE antes das rotas
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rotas
const rota = require("./app/routes/router");
app.use("/", rota);

// 404
app.use((req, res) => {
    res.status(404).render("pages/404", { url: req.originalUrl });
});

// Handler de erro
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).send("Erro interno do servidor");
});

app.listen(porta, () => {
    console.log(`Servidor on-line \nhttp://localhost:${porta}`);
});
