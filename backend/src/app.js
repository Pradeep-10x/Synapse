import express from 'express';
import mongoose from "mongoose";
import dotenv from 'dotenv';
import cors from "cors"
dotenv.config();
import path from "path"
import helmet from "helmet"
import compression from "compression"
import cookieParser from "cookie-parser"
import { ApiError } from "./utils/ApiError.js"
import { logger } from "./utils/logger.js"
import { sanitizeRequest } from "./middlewares/sanitizeRequest.js"
import limiter from "./middlewares/rateLimiter.js"
import userRouter from "./routes/user.routes.js"
import postRouter from "./routes/post.routes.js"
import feedRouter from "./routes/feed.routes.js"
import commentRouter from "./routes/comment.routes.js"
import likeRouter from "./routes/like.routes.js"
import notificationRouter from "./routes/notification.routes.js"
import messageRouter from "./routes/message.routes.js"
import reelRouter from "./routes/reel.routes.js"
import storyRouter from "./routes/story.routes.js"
import communityRoutes from "./routes/community.routes.js";
import communityPostRoutes from "./routes/communityPost.routes.js";
import communityCommentRoutes from "./routes/communityComment.routes.js";
import communityChatRoutes from "./routes/communityChat.routes.js";
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './swagger.js';


const app = express()

// Trust one proxy hop (Render) so req.ip is real and can't be spoofed via X-Forwarded-For.
app.set("trust proxy", 1);

// We send credentials, so stick to an explicit allowlist and never reflect the origin back.
const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const corsOptions = {
  origin: function (origin, callback) {
    // No origin means a non-browser client (curl, mobile) — let those through.
    // For a disallowed origin we just drop the CORS headers so the browser
    // blocks it, rather than throwing and logging a 500 on every request.
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(null, false);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

// CSP off because it breaks Swagger UI's inline scripts/styles, and the API
// only serves JSON anyway. The rest of helmet (HSTS, noSniff, etc.) stays on.
app.use(helmet({ contentSecurityPolicy: false }));
app.use(compression());
app.use(cors(corsOptions));

app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(sanitizeRequest);
app.use(express.static(path.resolve("./public")));

app.use("/api/v1", limiter);

// EC2 runs each release from releases/<commit>/src/app.js.
const release = new URL(import.meta.url).pathname.match(/\/releases\/([a-f0-9]{40})\/src\/app\.js$/)?.[1];

app.get("/health", (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ status: "unavailable" });
  }
  res.status(200).json({ status: "ok", timestamp: new Date().toISOString(), release });
});

app.use("/api/v1/user", userRouter);
app.use("/api/v1/post", postRouter);
app.use("/api/v1/feed", feedRouter);
app.use("/api/v1/comment", commentRouter);
app.use("/api/v1/like", likeRouter);
app.use("/api/v1/notification", notificationRouter);
app.use("/api/v1/message", messageRouter);
app.use("/api/v1/reel", reelRouter);
app.use("/api/v1/story", storyRouter);
app.use("/api/v1/community", communityRoutes);
app.use("/api/v1/community-post", communityPostRoutes);
app.use("/api/v1/community-comments", communityCommentRoutes);
app.use("/api/v1/community-chat", communityChatRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use((err, req, res, _next) => {
  if (err instanceof ApiError) {
    return res.status(err.statusCode).json({
      success: false,
      message: err.message,
      errors: err.errors,
      data: null
    });
  }

  if (err.name === 'MulterError') {
    return res.status(400).json({
      success: false,
      message: err.message || "File upload error",
      data: null
    });
  }

  logger.error("Unhandled error:", err);
  return res.status(500).json({
    success: false,
    message: "Internal server error",
    data: null
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    data: null
  });
});

export { app }
