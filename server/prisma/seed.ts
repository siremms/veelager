import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Cities — adding a city later is just inserting here or via admin
  const cities = [
    { name: "Lagos", state: "Lagos" },
    { name: "Abuja", state: "FCT" },
    { name: "Port Harcourt", state: "Rivers" },
    { name: "Kaduna", state: "Kaduna" },
  ];
  for (const c of cities) {
    await prisma.city.upsert({ where: { name: c.name }, update: {}, create: c });
  }

  const lagos = await prisma.city.findUnique({ where: { name: "Lagos" } });
  const yaba = await prisma.neighborhood.upsert({
    where: { cityId_name: { cityId: lagos!.id, name: "Yaba" } },
    update: {},
    create: { cityId: lagos!.id, name: "Yaba" },
  });

  // Admin user
  const adminHash = await bcrypt.hash("Scoversedu1@", 10);
  await prisma.user.upsert({
    where: { email: "siremms300@gmail.com" },
    update: {},
    create: {
      email: "siremms300@gmail.com",
      passwordHash: adminHash,
      firstName: "Veelagers",
      lastName: "Admin",
      role: "ADMIN",
      isVerified: true,
    },
  });

  // Sample property + unit + rooms
  const property = await prisma.property.create({
    data: {
      neighborhoodId: yaba.id,
      name: "The Yaba Loft",
      address: "12 Herbert Macaulay Way, Yaba, Lagos",
      description: "Modern 3-bedroom shared flat minutes from Yabatech.",
      amenities: ["Wi-Fi", "24/7 Security", "Backup Power", "Water"],
      houseRules: ["No smoking indoors", "Quiet hours after 10pm", "Guests by approval"],
      photos: [],
      units: {
        create: [
          {
            name: "Flat A",
            type: "shared_flat",
            serviceFee: 50000,
            rooms: {
              create: [
                { label: "Room 1", rent: 900000, deposit: 150000, genderPref: "ANY" },
                { label: "Room 2", rent: 850000, deposit: 150000, genderPref: "ANY" },
                { label: "Room 3", rent: 950000, deposit: 150000, genderPref: "ANY" },
              ],
            },
          },
        ],
      },
    },
  });

  console.log("Seed complete:", property.name);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());