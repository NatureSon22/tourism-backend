import { z } from "zod";

export const forumJoinRoomSchema = z.object({
  postId: z.string().min(1, "postId is required"),
});

export const forumLeaveRoomSchema = z.object({
  postId: z.string().min(1, "postId is required"),
});

export const forumSendReplySchema = z.object({
  postId: z.string().min(1, "postId is required"),
  comment: z.string().min(1, "Comment is required"),
  parentId: z.number().int().optional(),
  clientId: z.union([z.string(), z.number()]).optional(),
});

export const forumReplyTypingSchema = z.object({
  postId: z.string().min(1, "postId is required"),
  userId: z.string().min(1, "userId is required"),
  userName: z.string().min(1, "userName is required"),
  clientId: z.union([z.string(), z.number()]).optional(),
});
