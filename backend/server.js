
const express = require("express");
const cors = require("cors");

const sequelize = require("./config/database");
const rotas = require("./routes");

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensagem: "API da Clínica Médica funcionando!"
  });
});

app.use("/api", rotas);

async function iniciarServidor() {
  try {
    await sequelize.authenticate();
    console.log("Conexão com o banco realizada.");

    await sequelize.sync();
    console.log("Tabelas sincronizadas.");

    app.listen(PORTA, () => {
      console.log(`Servidor rodando em http://localhost:${PORTA}`);
    });
  } catch (erro) {
    console.error("Erro ao iniciar o servidor:", erro);
    process.exit(1);
  }
}

iniciarServidor();
