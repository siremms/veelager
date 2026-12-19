import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

router.get("/", async (_req, res) => {
  const cities = await prisma.city.findMany({
    where: { isActive: true },
    include: { neighborhoods: true },
    orderBy: { name: "asc" },
  });
  res.json(cities);
});

export default router;