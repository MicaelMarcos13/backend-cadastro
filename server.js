import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Rota para criar usuário
app.post("/usuarios", async (req, res) => {
  try {
    const { name, email, age } = req.body;

    const user = await prisma.user.create({
      data: { name, email, age: Number(age) },
    });

    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Rota para listar usuários
app.get("/usuarios", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

app.delete("/usuarios/:id", async (req, res) => {
  await prisma.user.delete({
    where: { 
      id: req.params.id ,
    },
  });
  res.status(204).json({ message: "Usuário deletado com sucesso" });
  });

 HEAD

  // Rota de teste se backend está online
app.get("/healthz", (req, res) => {
  res.send("Backend está online!");
});

 

// Iniciar servidor
app.listen(3000, () => {
  console.log("🔥 Servidor rodando na porta 3000");
 
});




