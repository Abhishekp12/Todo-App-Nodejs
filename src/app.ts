import express from "express";
import cors from 'cors';
import todoRoutes from "./routes/todo.routes";
import authRoutes from "./routes/auth.routes";

const app = express();

app.use(cors());
app.use(express.json());

// Root route (for browser testing)
app.get("/", (req, res) => {
  res.json({ message: "Server is running!" });
});

// API routes
app.use('/api/todos', todoRoutes);

app.use('/api/auth', authRoutes);

// 404 handler (for debugging)
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

export default app