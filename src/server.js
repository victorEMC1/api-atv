const express = require("express");
const productRoutes = require("./routes/products.routes");

const app = express();
app.use(express.json());

app.use("/products", productRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Rota não encontrada" });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
