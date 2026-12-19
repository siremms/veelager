/// <reference types="node" />

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Cities
  const cities = [
    { name: "Lagos", state: "Lagos" },
    { name: "Abuja", state: "FCT" },
    { name: "Port Harcourt", state: "Rivers" },
    { name: "Kaduna", state: "Kaduna" },
  ];
  for (const c of cities) {
    await prisma.city.upsert({ where: { name: c.name }, update: {}, create: c });
  }

  // Neighborhoods — add a few per city so the dropdown works everywhere
  const neighborhoodsByCity: Record<string, string[]> = {
    "Lagos": ["Yaba", "Lekki", "Ikeja", "Surulere", "Gbagada"],
    "Abuja": ["Wuse", "Garki", "Maitama", "Gwarinpa", "Asokoro"],
    "Port Harcourt": ["GRA", "Trans Amadi", "Woji", "Rumuokoro"],
    "Kaduna": ["Barnawa", "Malali", "Kaduna Central", "Sabon Tasha"],
  };

  for (const [cityName, hoods] of Object.entries(neighborhoodsByCity)) {
    const city = await prisma.city.findUnique({ where: { name: cityName } });
    if (!city) continue;
    for (const name of hoods) {
      await prisma.neighborhood.upsert({
        where: { cityId_name: { cityId: city.id, name } },
        update: {},
        create: { cityId: city.id, name },
      });
    }
  }

  const lagos = await prisma.city.findUnique({ where: { name: "Lagos" } });
  const yaba = await prisma.neighborhood.findUnique({
    where: { cityId_name: { cityId: lagos!.id, name: "Yaba" } },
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
      profile: { create: {} },
    },
  });

  // Sample property + unit + rooms
  const existing = await prisma.property.findFirst({ where: { name: "The Yaba Loft" } });
  if (!existing && yaba) {
    const property = await prisma.property.create({
      data: {
        neighborhoodId: yaba.id,
        name: "The Yaba Loft",
        address: "12 Herbert Macaulay Way, Yaba, Lagos",
        description: "Modern 3-bedroom shared flat minutes from Yabatech.",
        amenities: ["Wi-Fi", "24/7 Security", "Backup Power", "Water"],
        houseRules: ["No smoking indoors", "Quiet hours after 10pm", "Guests by approval"],
        photos: [],
        videos: [],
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
  } else {
    console.log("Property already exists, skipping.");
  }

  // Communities
  const communitySeeds = [
    { name: "Veelagers Lagos", slug: "city-lagos", type: "CITY", description: "Lagos members. Events, news, meetups.", emoji: "🌆" },
    { name: "Veelagers Abuja", slug: "city-abuja", type: "CITY", description: "Abuja members.", emoji: "🏛️" },
    { name: "Veelagers Port Harcourt", slug: "city-ph", type: "CITY", description: "Port Harcourt members.", emoji: "🌊" },
    { name: "Veelagers Kaduna", slug: "city-kaduna", type: "CITY", description: "Kaduna members.", emoji: "🌄" },
    { name: "Hustlers", slug: "tribe-hustlers", type: "TRIBE", description: "Career builders, professionals.", emoji: "💼" },
    { name: "Corpers", slug: "tribe-corpers", type: "TRIBE", description: "NYSC members across Nigeria.", emoji: "🎖️" },
    { name: "Founders", slug: "tribe-founders", type: "TRIBE", description: "Entrepreneurs and builders.", emoji: "🚀" },
    { name: "Scholars", slug: "tribe-scholars", type: "TRIBE", description: "Students and researchers.", emoji: "📚" },
    { name: "Creators", slug: "tribe-creators", type: "TRIBE", description: "Designers, devs, artists.", emoji: "🎨" },
    { name: "Explorers", slug: "tribe-explorers", type: "TRIBE", description: "Finding our way.", emoji: "🧭" },
  ];
  for (const c of communitySeeds) {
    await prisma.community.upsert({ where: { slug: c.slug }, update: {}, create: c });
  }

  // Sample event in Lagos
  const lagosCity = await prisma.community.findUnique({ where: { slug: "city-lagos" } });
  if (lagosCity) {
    const existingEvent = await prisma.event.findFirst({ where: { communityId: lagosCity.id, title: "House Dinner · Yaba" } });
    if (!existingEvent) {
      await prisma.event.create({
        data: {
          communityId: lagosCity.id,
          title: "House Dinner · Yaba",
          description: "Monthly Veelagers dinner for Lagos members. Good food, real connections.",
          location: "The Yaba Loft, Yaba, Lagos",
          startsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          capacity: 30,
        },
      });
      console.log("Sample event created.");
    }
  }

  console.log("🌱 Seed complete.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());