import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import http from "http";
import path from "path";
import { initSocket } from "./socket";
import authRoutes from "./routes/auth";
import cityRoutes from "./routes/cities";
import listingRoutes from "./routes/listings";
import applicationRoutes from "./routes/applications";
import paymentRoutes from "./routes/payments";
import chatRoutes from "./routes/chat";
import adminRoutes from "./routes/admin";
import uploadRoutes from "./routes/uploads";
import userRoutes from "./routes/users";
import communityRoutes from "./routes/communities";

const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "5mb" }));
app.use(rateLimit({ windowMs: 60_000, max: 200 }));

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));
app.use("/api/auth", authRoutes);
app.use("/api/cities", cityRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/uploads", uploadRoutes);
app.use("/api/users", userRoutes);
app.use("/api/communities", communityRoutes);

const server = http.createServer(app);
initSocket(server);

const PORT = Number(process.env.PORT) || 4000;
server.listen(PORT, () => console.log(`🚀 Veelagers API on http://localhost:${PORT}`));