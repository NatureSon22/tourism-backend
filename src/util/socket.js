import fs from "node:fs";
import path from "node:path";
import jwt from "jsonwebtoken";
import { Server } from "socket.io";
import { v4 as uuidv4 } from "uuid";
import {
  forumJoinRoomSchema,
  forumLeaveRoomSchema,
  forumSendReplySchema,
  forumReplyTypingSchema,
} from "../validations/forum.schema.js";

let io;

const loadPublicKey = () => {
  const publicKeyPath = process.env.jwtAuthPublicPath;
  if (!publicKeyPath) {
    throw new Error(
      "Environment variable jwtAuthPublicPath is required for socket authentication",
    );
  }
  return fs.readFileSync(path.resolve(publicKeyPath), "utf-8");
};

const getAuthToken = (handshake) => {
  if (handshake?.auth?.token) {
    return handshake.auth.token;
  }

  const authHeader = handshake?.headers?.authorization;
  if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7);
  }

  return null;
};

const getForumRoomName = (postId) => `forumRoom:${postId}`;

const validatePayload = (payload, fields) => {
  if (!payload || typeof payload !== "object") {
    throw new Error("Payload must be an object");
  }

  for (const { name, type, required } of fields) {
    const value = payload[name];
    if (required && (value === undefined || value === null)) {
      throw new Error(`Missing required field: ${name}`);
    }

    if (value !== undefined && value !== null) {
      if (type === "string" && typeof value !== "string") {
        throw new Error(`Field ${name} must be a string`);
      }
      if (type === "optional:number" && typeof value !== "number") {
        throw new Error(`Field ${name} must be a number when provided`);
      }
      if (
        type === "optional" &&
        typeof value !== "string" &&
        typeof value !== "number"
      ) {
        throw new Error(
          `Field ${name} must be a string or number when provided`,
        );
      }
    }
  }
};

export const initSocket = (httpServer, db) => {
  if (!db) {
    throw new Error("Database instance is required to initialize sockets");
  }

  const publicKey = loadPublicKey();

  io = new Server(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
    transports: ["websocket"],
  });

  io.use((socket, next) => {
    const token = getAuthToken(socket.handshake);
    if (!token) {
      return next(new Error("Authentication token missing"));
    }

    jwt.verify(
      token,
      publicKey,
      { algorithms: ["RS256"] },
      async (err, decoded) => {
        if (err || !decoded?.userId) {
          return next(new Error("Invalid authentication token"));
        }

        try {
          const rows = await db.query(
            `SELECT u.id, u.email, u.status, u.is_super_admin, cp.username AS userName, cp.first_name AS firstName, cp.last_name AS lastName
           FROM users u
           LEFT JOIN consumer_profile cp ON u.id = cp.user_id
           WHERE u.id = ?`,
            [decoded.userId],
          );

          const user = Array.isArray(rows) ? rows[0] : rows;
          if (!user) {
            return next(new Error("Authenticated user not found"));
          }

          socket.user = user;
          return next();
        } catch (databaseError) {
          console.error("Socket auth database error:", databaseError);
          return next(new Error("Socket authentication failed"));
        }
      },
    );
  });

  io.on("connection", (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on("forum:joinRoom", (payload) => {
      try {
        forumJoinRoomSchema.parse(payload);
        const room = getForumRoomName(payload.postId);
        socket.join(room);
        socket.emit("forum:joinedRoom", { postId: payload.postId });
      } catch (error) {
        socket.emit("forum:error", { message: error.message });
      }
    });

    socket.on("forum:leaveRoom", (payload) => {
      try {
        forumLeaveRoomSchema.parse(payload);
        const room = getForumRoomName(payload.postId);
        socket.leave(room);
        socket.emit("forum:leftRoom", { postId: payload.postId });
      } catch (error) {
        socket.emit("forum:error", { message: error.message });
      }
    });

    socket.on("forum:sendReply", (payload) => {
      try {
        forumSendReplySchema.parse(payload);

        const room = getForumRoomName(payload.postId);
        const reply = {
          id: uuidv4(),
          postId: payload.postId,
          comment: payload.comment,
          parentId: payload.parentId ?? null,
          clientId: payload.clientId ?? null,
          authorId: socket.user.id,
          authorName: socket.user.userName || socket.user.email,
          createdAt: new Date().toISOString(),
        };

        io.in(room).emit("forum:replyCreated", reply);
      } catch (error) {
        socket.emit("forum:error", { message: error.message });
      }
    });

    socket.on("forum:replyTyping", (payload) => {
      try {
        forumReplyTypingSchema.parse(payload);
        const room = getForumRoomName(payload.postId);
        socket.to(room).emit("forum:replyTyping", payload);
      } catch (error) {
        socket.emit("forum:error", { message: error.message });
      }
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });

    socket.on("error", (error) => {
      console.warn(`Socket error for ${socket.id}:`, error.message || error);
    });
  });

  io.on("connection_error", (err) => {
    console.warn("Socket connection error:", err.message || err);
  });

  return io;
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket.io is not initialized!");
  }
  return io;
};
