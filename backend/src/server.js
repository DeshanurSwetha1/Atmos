import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

import { connectDB } from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import pulseRoutes from "./routes/pulseRoutes.js";
import kudosRoutes from "./routes/kudosRoutes.js";
import questionRoutes from "./routes/questionRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";




dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true
  })
);

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL }
});

// attach io to req
app.use((req, res, next) => {
  req.io = io;
  next();
});

io.on("connection", (socket) => {
  console.log("✅ Socket connected:", socket.id);

  socket.on("join_team", (teamId) => {
    socket.join(String(teamId));
    console.log("✅ Joined room:", teamId);
  });

  socket.on("disconnect", () => {
    console.log("❌ Socket disconnected:", socket.id);
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/pulse", pulseRoutes);
app.use("/api/kudos", kudosRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api/teams", teamRoutes);

app.get("/", (req, res) => res.send("ATMOS Backend Running ✅"));

server.listen(process.env.PORT, () =>
  console.log(`✅ Server running on port ${process.env.PORT}`)
);

