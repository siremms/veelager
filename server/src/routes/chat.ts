import { Router } from "express";
import { prisma } from "../lib/prisma";
import { requireAuth, AuthReq } from "../middleware/auth";
import { io } from "../socket";

const router = Router();

router.get("/threads", requireAuth, async (req: AuthReq, res) => {
  const me = req.user!.userId;
  const threads = await prisma.chatThread.findMany({
    where: { participants: { some: { userId: me } } },
    include: {
      participants: {
        include: {
          user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true, role: true } },
        },
      },
      messages: { orderBy: { createdAt: "desc" }, take: 1 },
    },
    orderBy: { createdAt: "desc" },
  });

  const shaped = threads.map((t) => {
    const others = t.participants.filter((p) => p.userId !== me).map((p) => p.user);
    const meRole = t.participants.find((p) => p.userId === me)?.user.role;
    const isStaffViewer = meRole === "ADMIN" || meRole === "STAFF";
    const displayTitle = isStaffViewer && others.length > 0
      ? `${others[0].firstName} ${others[0].lastName}`
      : (t.title || "Conversation");
    return {
      ...t,
      displayTitle,
      otherUser: others[0] || null,
      lastMessage: t.messages[0] || null,
    };
  });

  res.json(shaped);
});

router.post("/threads", requireAuth, async (req: AuthReq, res) => {
  const { type, title, participantIds, unitId } = req.body;
  const thread = await prisma.chatThread.create({
    data: {
      type, title, unitId,
      participants: {
        create: [...new Set([...(participantIds || []), req.user!.userId])].map((userId) => ({ userId })),
      },
    },
    include: { participants: true },
  });
  res.json(thread);
});

router.get("/threads/:id/messages", requireAuth, async (req: AuthReq, res) => {
  const messages = await prisma.message.findMany({
    where: { threadId: req.params.id },
    include: { sender: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } } },
    orderBy: { createdAt: "asc" },
    take: 200,
  });
  res.json(messages);
});

router.post("/threads/:id/messages", requireAuth, async (req: AuthReq, res) => {
  const { body } = req.body;
  const message = await prisma.message.create({
    data: { threadId: req.params.id, senderId: req.user!.userId, body },
    include: { sender: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } } },
  });
  io.to(`thread:${req.params.id}`).emit("message:new", message);
  res.json(message);
});

export default router;