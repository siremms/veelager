import { Router } from "express";
import { prisma } from "../lib/prisma";
import { allPlansPricing } from "../lib/pricing";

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
                    annualRent: {
                      ...(minRent ? { gte: Number(minRent) } : {}),
                      ...(maxRent ? { lte: Number(maxRent) } : {}),
                    },
                  }
                : {}),
            },
            include: {
              leases: {
                where: { status: "ACTIVE" },
                include: {
                  user: { select: { id: true, firstName: true, lastName: true } },
                },
              },
            },
          },
        },
      },
    },
  });

  const listings = properties.flatMap((p) =>
    p.units
      .filter((u) => !type || u.type === type)
      .flatMap((u) => {
        // Calculate occupancy for this unit
        const capacity = u.capacity || u.rooms.length;
        const allRooms = u.rooms.length; // total rooms in unit
        const occupied = u.rooms.filter((r) => r.status === "OCCUPIED").length;
        const remaining = Math.max(0, capacity - occupied);

        // Gather all current housemates in this unit (from any active lease)
        const housemates = u.rooms.flatMap((r) =>
          r.leases.map((l) => ({
            firstName: l.user.firstName,
            lastName: l.user.lastName,
            initials: `${l.user.firstName?.[0] || ""}${l.user.lastName?.[0] || ""}`,
          }))
        );

        return u.rooms.map((r) => ({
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
          rent: r.annualRent,
          deposit: r.deposit,
          serviceFee: u.serviceFee,
          genderPref: r.genderPref,
          availableFrom: r.availableFrom,
          status: r.status,
          plans: allPlansPricing(r.annualRent),
          // Occupancy info
          unitName: u.name,
          capacity,
          filled: occupied,
          remaining,
          totalRooms: allRooms,
          housemates,
        }));
      })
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
          rooms: {
            include: {
              leases: {
                where: { status: "ACTIVE" },
                include: {
                  user: { select: { id: true, firstName: true, lastName: true } },
                },
              },
            },
          },
        },
      },
    },
  });
  if (!room) return res.status(404).json({ error: "Not found" });

  const plans = allPlansPricing(room.annualRent);

  const capacity = room.unit.capacity || room.unit.rooms.length;
  const occupied = room.unit.rooms.filter((r) => r.status === "OCCUPIED").length;
  const remaining = Math.max(0, capacity - occupied);
  const housemates = room.unit.rooms.flatMap((r) =>
    r.leases.map((l) => ({
      firstName: l.user.firstName,
      lastName: l.user.lastName,
      initials: `${l.user.firstName?.[0] || ""}${l.user.lastName?.[0] || ""}`,
    }))
  );

  // Roommates info per room (to show who lives where)
  const roomMates = room.unit.rooms.map((r) => ({
    id: r.id,
    label: r.label,
    status: r.status,
    occupant: r.leases[0]
      ? {
          firstName: r.leases[0].user.firstName,
          lastName: r.leases[0].user.lastName,
          initials: `${r.leases[0].user.firstName?.[0] || ""}${r.leases[0].user.lastName?.[0] || ""}`,
        }
      : null,
  }));

  res.json({
    ...room,
    rent: room.annualRent,
    plans,
    capacity,
    filled: occupied,
    remaining,
    housemates,
    roomMates,
  });
});

export default router;