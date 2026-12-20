import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAuth, requireRole, AuthReq } from "../middleware/auth";

const router = Router();
router.use(requireAuth, requireRole("ADMIN", "STAFF"));

// ---------- CITIES ----------
router.get("/cities", async (_req, res) => {
  const cities = await prisma.city.findMany({
    include: { neighborhoods: { orderBy: { name: "asc" } } },
    orderBy: { name: "asc" },
  });
  res.json(cities);
});

router.post("/cities", async (req, res) => {
  const parsed = z.object({ name: z.string().min(1), state: z.string().min(1) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues });

  const exists = await prisma.city.findUnique({ where: { name: parsed.data.name } });
  if (exists) return res.status(409).json({ error: "City already exists" });

  const city = await prisma.city.create({ data: parsed.data });
  res.json(city);
});

// ---------- NEIGHBORHOODS ----------
router.post("/neighborhoods", async (req, res) => {
  const parsed = z.object({ cityId: z.string(), name: z.string().min(1) }).safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues });

  const city = await prisma.city.findUnique({ where: { id: parsed.data.cityId } });
  if (!city) return res.status(404).json({ error: "City not found" });

  const exists = await prisma.neighborhood.findUnique({
    where: { cityId_name: { cityId: parsed.data.cityId, name: parsed.data.name } },
  });
  if (exists) return res.status(409).json({ error: "Neighborhood already exists" });

  const hood = await prisma.neighborhood.create({
    data: { cityId: parsed.data.cityId, name: parsed.data.name },
  });
  res.json(hood);
});

// ---------- GEO ----------
router.get("/geo", async (_req, res) => {
  const cities = await prisma.city.findMany({
    include: { neighborhoods: { orderBy: { name: "asc" } } },
    orderBy: { name: "asc" },
  });
  res.json(cities);
});

// ---------- PROPERTIES ----------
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
    capacity: z.number().int().min(1).optional(),   // NEW
    rooms: z.array(z.object({
      label: z.string(),
      annualRent: z.number().int(),
      deposit: z.number().int(),
      genderPref: z.string().default("ANY"),
    })).min(1),
  }),
});

// router.post("/properties", async (req: AuthReq, res) => {
//   const parsed = createPropertySchema.safeParse(req.body);
//   if (!parsed.success) return res.status(400).json({ error: parsed.error.issues });
//   const { unit, ...propertyData } = parsed.data;

//   const property = await prisma.property.create({
//     data: {
//       ...propertyData,
//       units: {
//         create: [{
//           name: unit.name,
//           type: unit.type,
//           serviceFee: unit.serviceFee,
//           rooms: { create: unit.rooms },
//         }],
//       },
//     },
//     include: { units: { include: { rooms: true } } },
//   });
//   res.json(property);
// });



router.post("/properties", async (req: AuthReq, res) => {
  const parsed = createPropertySchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.issues });
  const { unit, ...propertyData } = parsed.data;

  const capacity = unit.capacity ?? unit.rooms.length;

  const property = await prisma.property.create({
    data: {
      ...propertyData,
      units: {
        create: [{
          name: unit.name,
          type: unit.type,
          serviceFee: unit.serviceFee,
          capacity,
          rooms: { create: unit.rooms },
        }],
      },
    },
    include: { units: { include: { rooms: true } } },
  });
  res.json(property);
});







export default router;