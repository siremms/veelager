import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole, AuthReq } from "../middleware/auth";

const router = Router();
router.use(requireAuth, requireRole("ADMIN", "STAFF"));

const createPropertySchema = z.object({
  neighborhoodId: z.string(),
  name: z.string().min(1),
  address: z.string().min(1),
  description: z.string().optional(),
  amenities: z.array(z.string()).default([]),
  houseRules: z.array(z.string()).default([]),
  photos: z.array(z.string()).default([]),
  videos: z.array(z.string()).default([]),
  unit: z.object({
    name: z.string().min(1),
    type: z.string().default("shared_flat"),
    serviceFee: z.number().int().default(0),
    rooms: z.array(z.object({
      label: z.string(),
      rent: z.number().int(),
      deposit: z.number().int(),
      genderPref: z.string().default("ANY"),
    })).min(1),
  }),
});

router.post("/properties", async (req: AuthReq, res) => {
  const parsed = createPropertySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues });
  const { unit, ...propertyData } = parsed.data;

  const property = await prisma.property.create({
    data: {
      ...propertyData,
      units: {
        create: [{
          name: unit.name,
          type: unit.type,
          serviceFee: unit.serviceFee,
          rooms: { create: unit.rooms },
        }],
      },
    },
    include: { units: { include: { rooms: true } } },
  });
  res.json(property);
});

router.get("/geo", async (_req, res) => {
  const cities = await prisma.city.findMany({
    include: { neighborhoods: true },
    orderBy: { name: "asc" },
  });
  res.json(cities);
});

export default router;