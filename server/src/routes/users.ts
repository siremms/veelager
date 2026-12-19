import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAuth, AuthReq } from "../middleware/auth";

const router = Router();

const updateProfileSchema = z.object({
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  occupation: z.string().optional(),
  bio: z.string().optional(),
  gender: z.string().optional(),
  tribe: z.enum(["HUSTLER", "CORPER", "SCHOLAR", "FOUNDER", "CREATOR", "EXPLORER"]).optional(),
});

router.patch("/profile", requireAuth, async (req: AuthReq, res) => {
  const parsed = updateProfileSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues });
  const { firstName, lastName, phone, ...profileData } = parsed.data;

  const [user, profile] = await Promise.all([
    prisma.user.update({
      where: { id: req.user!.userId },
      data: {
        ...(firstName ? { firstName } : {}),
        ...(lastName ? { lastName } : {}),
        ...(phone ? { phone } : {}),
      },
    }),
    prisma.profile.update({
      where: { userId: req.user!.userId },
      data: profileData,
    }),
  ]);

  const { passwordHash, ...safeUser } = user;
  res.json({ user: safeUser, profile });
});

export default router;