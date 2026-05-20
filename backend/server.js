const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Tarefa = require("./models/Tarefa");

const app = express();

app.use(cors());
app.use(express.json());

// CONEXÃO MONGODB
mongoose.connect(
  "mongodb+srv://pessoa:12345@cluster0.zfdlmor.mongodb.net/tarefas?retryWrites=true&w=majority"
)
.then(() => {
  console.log("MongoDB conectado");
})
.catch((err) => {
  console.log(err);
});

// TESTE
app.get("/", (req, res) => {
  res.send("API funcionando");
});

// LISTAR
app.get("/tarefas", async (req, res) => {
  const tarefas = await Tarefa.find();
  res.json(tarefas);
});

// CRIAR
app.post("/tarefas", async (req, res) => {
  const tarefa = await Tarefa.create(req.body);
  res.json(tarefa);
});

// ATUALIZAR
app.put("/tarefas/:id", async (req, res) => {
  const tarefa = await Tarefa.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(tarefa);
});

// DELETAR
app.delete("/tarefas/:id", async (req, res) => {
  await Tarefa.findByIdAndDelete(req.params.id);

  res.json({ ok: true });
});

app.listen(3000, '0.0.0.0', () => {
  console.log("Servidor rodando");
});