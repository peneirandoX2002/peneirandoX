const express = require("express");
const router = express.Router();
const { body, validationResult } = require("express-validator");

// Landing page
router.get("/", (req, res) => {
    res.render("pages/landing-page", { title: "PeneirandoX - Revele Seu Talento!" });
});

// Login - GET
router.get("/login", (req, res) => {
    res.render("pages/login", {
        title: "PeneirandoX - Login",
        erros: null,
        valores: { email: "" },
    });
});

// Login - POST
router.post(
    "/login",
    [
        body("email").isEmail().withMessage("Informe um e-mail válido"),
        body("senha").notEmpty().withMessage("Informe a senha"),
    ],
    (req, res) => {
        const erros = validationResult(req);
        if (!erros.isEmpty()) {
            return res.render("pages/login", {
                title: "PeneirandoX - Login",
                erros: erros.array(),
                valores: { email: req.body.email || "" },
            });
        }
        // TODO: autenticação real
        res.redirect("/");
    }
);

// Cadastro - GET
router.get("/cadastro", (req, res) => {
    res.render("pages/cadastro", {
        title: "PeneirandoX - Cadastro",
        erros: null,
        valores: { nome: "", email: "" },
    });
});

// Cadastro - POST
router.post(
    "/cadastro",
    [
        body("nome").trim().notEmpty().withMessage("Informe seu nome"),
        body("email").isEmail().withMessage("Informe um e-mail válido"),
        body("senha").isLength({ min: 6 }).withMessage("A senha deve ter pelo menos 6 caracteres"),
        body("confirmarSenha").custom((valor, { req }) => {
            if (valor !== req.body.senha) {
                throw new Error("As senhas não conferem");
            }
            return true;
        }),
    ],
    (req, res) => {
        const erros = validationResult(req);
        if (!erros.isEmpty()) {
            return res.render("pages/cadastro", {
                title: "PeneirandoX - Cadastro",
                erros: erros.array(),
                valores: { nome: req.body.nome || "", email: req.body.email || "" },
            });
        }
        // TODO: persistência real
        res.redirect("/login");
    }
);

// Páginas institucionais simples
router.get("/sobre", (req, res) => {
    res.render("pages/institucional", { title: "Sobre - PeneirandoX", pageTitle: "Sobre", texto: "Somos a PeneirandoX." });
});
router.get("/contato", (req, res) => {
    res.render("pages/institucional", { title: "Contato - PeneirandoX", pageTitle: "Contato", texto: "Fale conosco." });
});
router.get("/ajuda", (req, res) => {
    res.render("pages/institucional", { title: "Ajuda - PeneirandoX", pageTitle: "Ajuda", texto: "Central de ajuda." });
});

// Esportes (rotas dinâmicas de exemplo)
router.get("/esportes/:modalidade", (req, res) => {
    const { modalidade } = req.params;
    res.render("pages/institucional", {
        title: `${modalidade} - PeneirandoX`,
        pageTitle: modalidade.charAt(0).toUpperCase() + modalidade.slice(1),
        texto: `Seletivas de ${modalidade}.`,
    });
});

module.exports = router;
