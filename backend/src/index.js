import express from "express";
import demoRoutes from "./routes/demo.js";

const app = express();
const PORT = 5000;

app.use(express.json());
app.use("/api", demoRoutes);

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
