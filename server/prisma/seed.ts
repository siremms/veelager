import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Admin user — always ensure it exists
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

  // Communities — structural, always keep
  const communitySeeds = [
    { name: "Veelagers Lagos", slug: "city-lagos", type: "CITY", description: "Lagos members.", emoji: "🌆" },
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

  console.log("🌱 Minimal seed complete. Admin + communities ready.");
  console.log("   Admin: siremms300@gmail.com / Scoversedu1@");
  console.log("   Cities, neighborhoods, and properties should now be created via the admin UI.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());