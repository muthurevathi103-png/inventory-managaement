const express = require("express");

const app = express();

app.use(express.json());

const userRoutes = require("./routes/user.routes");
const productRoutes = require("./routes/product.routes");

app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);

const PORT = 8081;

app.listen(PORT, () => {
    console.log(`Server Running On Port ${PORT}`);
});