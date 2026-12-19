import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

router.get("/", async (req, res) => {
  const { city, minRent, maxRent, type } = req.query;

  const properties = await prisma.property.findMany({
    where: {
      ...(city ? { neighborhood: { city: { name: String(city) } } } : {}),
    },
    include: {
      neighborhood: { include: { city: true } },
      units: {
        include: {
          rooms: {
            where: {
              ...(minRent || maxRent
                ? {
                    rent: {
                      ...(minRent ? { gte: Number(minRent) } : {}),
                      ...(maxRent ? { lte: Number(maxRent) } : {}),
                    },
                  }
                : {}),
            },
          },
        },
      },
    },
  });

  const listings = properties.flatMap((p) =>
    p.units
      .filter((u) => !type || u.type === type)
      .flatMap((u) =>
        u.rooms.map((r) => ({
          roomId: r.id,
          unitId: u.id,
          propertyId: p.id,
          title: `${p.name} · ${r.label}`,
          city: p.neighborhood.city.name,
          neighborhood: p.neighborhood.name,
          propertyName: p.name,
          address: p.address,
          photos: p.photos,
          videos: p.videos,
          rent: r.rent,
          deposit: r.deposit,
          serviceFee: u.serviceFee,
          genderPref: r.genderPref,
          availableFrom: r.availableFrom,
          status: r.status,
        }))
      )
  );

  res.json(listings);
});

router.get("/:roomId", async (req, res) => {
  const room = await prisma.room.findUnique({
    where: { id: req.params.roomId },
    include: {
      unit: {
        include: {
          property: {
            include: { neighborhood: { include: { city: true } } },
          },
          rooms: true,
        },
      },
    },
  });
  if (!room) return res.status(404).json({ error: "Not found" });
  res.json(room);
});

export default router;