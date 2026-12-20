import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole, AuthReq } from "../middleware/auth";

const router = Router();

const applySchema = z.object({
  roomId: z.string(),
  fullName: z.string().min(1),
  phone: z.string().min(5),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  occupation: z.string().optional(),
  employerOrSchool: z.string().optional(),
  moveInDate: z.string().optional(),
  stayDuration: z.string().optional(),
  idType: z.string().min(1),
  idNumber: z.string().min(1),
  idDocumentUrl: z.string().min(1),
  emergencyName: z.string().optional(),
  emergencyPhone: z.string().optional(),
  paymentPlan: z.enum(["MONTHLY", "QUARTERLY", "SEMI_ANNUAL", "ANNUAL"]),
  note: z.string().optional(),
});

router.post("/", requireAuth, async (req: AuthReq, res) => {
  const parsed = applySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues });

  const room = await prisma.room.findUnique({
    where: { id: parsed.data.roomId },
    include: { unit: { include: { property: true } } },
  });
  if (!room) return res.status(404).json({ error: "Room not found" });

  const d = parsed.data;
  const app = await prisma.application.create({
    data: {
      userId: req.user!.userId,
      roomId: room.id,
      fullName: d.fullName,
      phone: d.phone,
      dateOfBirth: d.dateOfBirth ? new Date(d.dateOfBirth) : null,
      gender: d.gender,
      occupation: d.occupation,
      employerOrSchool: d.employerOrSchool,
      moveInDate: d.moveInDate ? new Date(d.moveInDate) : null,
      stayDuration: d.stayDuration,
      idType: d.idType,
      idNumber: d.idNumber,
      idDocumentUrl: d.idDocumentUrl,
      emergencyName: d.emergencyName,
      emergencyPhone: d.emergencyPhone,
      paymentPlan: d.paymentPlan,
      note: d.note,
    },
  });

  const staff = await prisma.user.findFirst({ where: { role: { in: ["ADMIN", "STAFF"] } } });
  if (staff) {
    const thread = await prisma.chatThread.create({
      data: {
        type: "APPLICATION",
        title: `Application · ${room.unit.property.name} ${room.label}`,
        participants: {
          create: [{ userId: req.user!.userId }, { userId: staff.id }],
        },
      },
    });
    await prisma.message.create({
      data: {
        threadId: thread.id,
        senderId: staff.id,
        body: `Hi ${d.fullName}, we received your application for ${room.unit.property.name} — ${room.label}. We'll review it and get back to you shortly.`,
      },
    });
  }

  res.json(app);
});

router.get("/mine", requireAuth, async (req: AuthReq, res) => {
  const apps = await prisma.application.findMany({
    where: { userId: req.user!.userId },
    include: { room: { include: { unit: { include: { property: true } } } } },
    orderBy: { createdAt: "desc" },
  });
  res.json(apps);
});

router.get("/admin/queue", requireAuth, requireRole("ADMIN", "STAFF"), async (_req, res) => {
  const apps = await prisma.application.findMany({
    include: {
      user: { select: { id: true, email: true, firstName: true, lastName: true } },
      room: { include: { unit: { include: { property: true } } } },
    },
    orderBy: { createdAt: "desc" },
  });
  res.json(apps);
});

router.patch("/:id/review", requireAuth, requireRole("ADMIN", "STAFF"), async (req, res) => {
  const { status, reviewNote } = req.body;
  const app = await prisma.application.update({
    where: { id: req.params.id },
    data: { status, reviewNote, reviewedBy: (req as AuthReq).user!.userId },
  });

  if (status === "APPROVED") {
    await prisma.room.update({
      where: { id: app.roomId },
      data: { status: "OCCUPIED" },
    });
  }

  res.json(app);
});

export default router;